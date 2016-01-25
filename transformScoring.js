/*
    we receive data like this:
    {
        items: [], //items in the scoreboard
        stage: {} //the stage
    }

    and send out data like this:
    {
        data: [[]], //array of arrays to display as grid
        header: "", //string to display above the list
    }
 */
module.exports = function(msg) {
    var modified = msg.clone();
    modified.data = {
        data: msg.data.items.map(function(item) {
            return [
                item.rank,
                item.team.name,
                item.highest
            ];
        }),
        header: msg.data.stage.name
    }
    return modified;
}