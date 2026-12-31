// Runs the real API against a separate database, exercises_test, which is deleted afterwards.
import { test, before, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import mongoose from 'mongoose';

const PORT = 3099;
const URL = `http://127.0.0.1:${PORT}/exercises`;
const DATABASE = process.env.TEST_MONGODB_CONNECT_STRING || 'mongodb://127.0.0.1:27017/exercises_test';
const SQUAT = { name: 'Squat', reps: 10, weight: 30, unit: 'lbs', date: '07-18-24' };
const MISSING_ID = '369b336b8c8867f2cc165159';
let api;

function send(method, url, body) {
    return fetch(url, {
        method,
        headers: { 'content-type': 'application/json' },
        body: typeof body === 'string' ? body : JSON.stringify(body)
    });
}

before(async () => {
    await mongoose.connect(DATABASE, { serverSelectionTimeoutMS: 5000 });
    api = spawn(process.execPath, ['exercise_controller.mjs'], {
        cwd: new globalThis.URL('..', import.meta.url),
        env: { ...process.env, PORT, MONGODB_CONNECT_STRING: DATABASE },
        stdio: ['ignore', 'pipe', 'inherit']
    });
    await new Promise((resolve, reject) => {
        api.stdout.on('data', text => String(text).includes('listening') && resolve());
        api.once('exit', () => reject(new Error('The API did not start.')));
    });
});

beforeEach(() => mongoose.connection.collection('exercises').deleteMany({}));

after(async () => {
    api?.kill();
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
});

test('an exercise can be created, read, changed and deleted', async () => {
    const created = await send('POST', URL, SQUAT);
    assert.equal(created.status, 201);
    const { _id } = await created.json();

    const edited = await send('PUT', `${URL}/${_id}`, { ...SQUAT, reps: 20 });
    assert.equal(edited.status, 200);
    assert.equal((await edited.json()).reps, 20);

    const found = await (await fetch(`${URL}/${_id}`)).json();
    assert.equal(found.reps, 20);
    assert.equal((await (await fetch(URL)).json()).length, 1);

    assert.equal((await fetch(`${URL}/${_id}`, { method: 'DELETE' })).status, 204);
    assert.equal((await fetch(`${URL}/${_id}`)).status, 404);
});

test('invalid exercises are rejected when creating and editing', async () => {
    const { _id } = await (await send('POST', URL, SQUAT)).json();
    const invalid = [
        { name: '' }, { name: '   ' }, { name: 123 }, { name: undefined },
        { reps: 0 }, { reps: 1.5 }, { reps: '10' },
        { weight: -1 }, { unit: 'stone' },
        { date: '99-99-99' }, { date: '02-30-24' }, { date: '18-07-24' }, { date: '7-18-24' }
    ];

    for (const change of invalid) {
        const body = { ...SQUAT, ...change };
        assert.equal((await send('POST', URL, body)).status, 400, JSON.stringify(change));
        assert.equal((await send('PUT', `${URL}/${_id}`, body)).status, 400, JSON.stringify(change));
    }
    assert.equal((await send('POST', URL, '{broken')).status, 400);
});

test('leap days are accepted only in leap years', async () => {
    assert.equal((await send('POST', URL, { ...SQUAT, date: '02-29-24' })).status, 201);
    assert.equal((await send('POST', URL, { ...SQUAT, date: '02-29-25' })).status, 400);
});

test('unknown and malformed IDs return 404', async () => {
    for (const id of [MISSING_ID, 'undefined', 'abc']) {
        assert.equal((await fetch(`${URL}/${id}`)).status, 404, `GET ${id}`);
        assert.equal((await send('PUT', `${URL}/${id}`, SQUAT)).status, 404, `PUT ${id}`);
        assert.equal((await fetch(`${URL}/${id}`, { method: 'DELETE' })).status, 404, `DELETE ${id}`);
    }
});
