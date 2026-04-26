async function loadRepo() {
    const url = document.getElementById("repoUrl").value.trim();
    if (!url) return alert("Please enter an index.json URL");

    const packagesDiv = document.getElementById("packages");
    packagesDiv.innerHTML = "<p>Loading repository...</p>";

    try {
        const index = await fetch(url).then(r => r.json());

        packagesDiv.innerHTML = "";

        for (const pkgName of index.packages) {
            const pkgUrl = url.replace("index.json", `packages/${pkgName}.json`);
            const pkg = await fetch(pkgUrl).then(r => r.json());

            const card = document.createElement("div");
            card.className = "package";

            card.innerHTML = `
                <h2>${pkg.name} <span style="color:#a020f0;">${pkg.version}</span></h2>
                <p>${pkg.description}</p>

                <p><strong>Signature:</strong></p>
                <p class="signature">${pkg.signature}</p>

                <p><a href="${pkg.url}" style="color:#a020f0;">Download package</a></p>

                <p><strong>Install via DPM:</strong></p>
                <pre>dpm install ${pkg.name}</pre>
            `;

            packagesDiv.appendChild(card);
        }

    } catch (err) {
        packagesDiv.innerHTML = "<p style='color:red;'>Failed to load repository.</p>";
        console.error(err);
    }
}
