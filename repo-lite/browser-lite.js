function httpGet(url, callback) {
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4) {
            callback(xhr.responseText);
        }
    };
    xhr.open("GET", url, true);
    xhr.send();
}

function loadRepo() {
    var url = document.getElementById("repoUrl").value;
    var out = document.getElementById("output");

    out.innerHTML = "Loading repository...<br>";

    httpGet(url, function (text) {
        var index;
        try {
            index = JSON.parse(text);
        } catch (e) {
            out.innerHTML = "Failed to parse index.json<br>";
            return;
        }

        out.innerHTML = "<h2>Packages:</h2>";

        for (var i = 0; i < index.packages.length; i++) {
            (function (pkgName) {
                var pkgUrl = url.replace("index.json", "packages/" + pkgName + ".json");

                httpGet(pkgUrl, function (pkgText) {
                    var pkg;
                    try {
                        pkg = JSON.parse(pkgText);
                    } catch (e) {
                        out.innerHTML += "<b>" + pkgName + "</b>: failed to load<br>";
                        return;
                    }

                    out.innerHTML +=
                        "<h3>" + pkg.name + " (" + pkg.version + ")</h3>" +
                        "<p>" + pkg.description + "</p>" +
                        "<p><b>Signature:</b><br>" + pkg.signature + "</p>" +
                        "<p><a href='" + pkg.url + "'>Download package</a></p>" +
                        "<p><b>Install:</b><br>dpm install " + pkg.name + "</p>" +
                        "<hr>";
                });

            })(index.packages[i]);
        }
    });
}
