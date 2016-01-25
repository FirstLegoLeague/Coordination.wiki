//todo

module.exports = function(msg) {
    var modified = msg.clone();
    modified.data = {
        id: modified.data.statusId,
        timestamp_ms: +(new Date(modified.data.created)),
        text: modified.data.message,
        user: {
            screen_name: modified.data.author
        }
    };
    modified.topic = 'twitter:addMessage';
    return modified;
}