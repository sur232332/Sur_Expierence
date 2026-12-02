var usedIPs = [];
var finishedIPs = [];

function function200mb(a, b) {
    var parts1 = a.split('.').map(Number);
    var parts2 = b.split('.').map(Number);

    for (var i = 0; i < 4; i++) {
        if (parts1[i] < parts2[i]) {
            return -1;
        } else if (parts1[i] > parts2[i]) {
            return 1;
        }
    }
    return 0;
}

for (var k = 0; k < 500000; k++) {
    if (process.memoryUsage().heapUsed > 180 * 1024 * 1024) {
        console.log("Doesn't add ip");
        break;
    }
    var newIP = Math.floor(Math.random() * 256) + '.' +
                Math.floor(Math.random() * 256) + '.' +
                Math.floor(Math.random() * 256) + '.' +
                Math.floor(Math.random() * 256);
    finishedIPs.push(newIP);
}

finishedIPs.sort(function200mb);
console.log("Սորտավորվեց " + finishedIPs.length + " հատ IP");
