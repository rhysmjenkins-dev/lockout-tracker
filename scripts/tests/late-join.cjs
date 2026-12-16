// Run with node scripts/tests/late-join.cjs. All Sheet operations stay in memory.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const code = fs.readFileSync(path.join(__dirname, '../../apps-script/Code.gs'), 'utf8');
const fields = 'hand_id session_id hand_number player_id score lockout_player_id false_lockout comment lockout_score'.split(' ');
const players = [4, 17, 1009, 2000, 300];

function checkReplay(scores, expected, falseLockout = false) {
    const session = {
        players_involved: players.join(','),
        player_join_info: JSON.stringify({
            2000: {hand: 3, starting_score: 4},
            300: {hand: 4, starting_score: 11}
        }),
        false_lockout_penalty: 5
    };
    const rows = [];
    const sheet = {
        getLastRow: () => rows.length + 1,
        getRange: (start, column, count, width) => ({
            setValues(values) {
                assert.equal(start, rows.length + 2);
                assert.equal(column, 1);
                assert.equal(width, fields.length);
                assert.equal(values.length, count);
                for (const row of values) rows.push(Object.fromEntries(fields.map((key,i) => [key, row[i]])));
            }
        }),
        deleteRows: (start, count) => rows.splice(start - 2, count)
    };
    const api = vm.createContext({});
    vm.runInContext(code, api);
    api.getSheet = () => sheet;
    api.sheetToObjects = name => {
        assert.equal(name, 'hands');
        return rows.slice();
    };
    api.v2MutateSession = (payload, request, action, callback) => callback({id: 99, object: {...session}});
    api.v2SetRowValues = (tab, row, headers, changes) => Object.assign(session, changes);
    function play(number, values, declared = false) {
        return api.v2AddHand({
            session_id: 99, hand_number: number,
            scores: JSON.stringify(values.map((score, i) => ({player_id: players[i], score}))),
            no_lockout: !declared, lockout_player_id: declared ? 4 : '',
            lockout_score: declared ? values[0] : ''
        });
    }
    const start = () => JSON.parse(session.player_join_info)[300].starting_score;
    play(1, [1,1,1]);
    play(2, [3,0,5]);
    play(3, [9,4,6,9]);
    play(4, [0,5,7,9,12]);
    assert.equal(start(), 11);
    api.v2DeleteHand({session_id: 99, hand_number: 4});
    api.v2DeleteHand({session_id: 99, hand_number: 3});
    assert.equal(start(), 4);
    const replay = play(3, scores, falseLockout);
    assert.equal(replay.player_join_info, session.player_join_info);
    assert.equal(start(), expected);
    assert.equal(JSON.parse(session.player_join_info)[2000].starting_score, 4);
    play(4, [1,-1,18,3,6]);
    const finalScores = api.v2GetFinalSessionScoresFromHands(session, rows);
    assert.equal(finalScores.find(row => row.player_id === '300').total, expected + 6);
    assert.equal(rows.length, 15);
}

// Hand 3 totals are 14, 9, 15 and 9. Their mean rounds to 12.
checkReplay([10,8,9,5], 12);
checkReplay([5,8,9,5], 12, true);
checkReplay([0,0,0,0], 4);
console.log('PASS late-join replay, false lockout, unchanged average and final scores');
