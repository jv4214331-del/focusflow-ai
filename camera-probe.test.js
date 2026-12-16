const test = require('node:test');
const assert = require('node:assert/strict');
const { improvesMode, selectMode } = require('./camera-probe');

test('prefer stable modes except when crossing a threshold', () => {
    const better = (a, b) => improvesMode({ fps: a }, { fps: b });
    assert.ok(better(24.9, 25));
    assert.ok(better(26, 27));
    assert.ok(!better(25, 25.9));
    assert.ok(!improvesMode({ fps: 20 }, { fps: 30, error: 'timeout' }));
    assert.ok(!better(20, Infinity));
});

async function simulate(fps, speeds) {
    const report = { modes: [] };
    const best = await selectMode({ fps }, report, () => {}, async () => {
        assert.ok(speeds.length, 'unexpected camera request');
        return { fps: speeds.shift() };
    });
    return [best.w, best.fps, report.modes.length];
}

test('stop at target and skip low resolutions when already usable', async () => {
    assert.deepEqual(await simulate(30, []), [640, 30, 1]);
    assert.deepEqual(await simulate(24, [27]), [800, 27, 2]);
    assert.deepEqual(await simulate(24.9, [25, 21]), [800, 25, 3]);
});
test('try lighter modes only below minimum', async () => {
    assert.deepEqual(await simulate(18, [19, 16, 28]), [480, 28, 4]);
});
