function toggleChangelog(){
    const changelog = document.getElementById("changelogContainer");
    const buttonBox = document.getElementById("buttonBox");
    const grid = document.getElementById("grid");

    let shown = changelog.classList.contains("changelogVisible");

    if (shown) {
        changelog.classList.remove("changelogVisible");
        buttonBox.classList.remove("changelogVisible");
        grid.classList.remove("changelogVisible");
    } else {
        changelog.classList.add("changelogVisible");
        buttonBox.classList.add("changelogVisible");
        grid.classList.add("changelogVisible");
    }
}

// Added a modified version of the tooltip system in Rock'd Paper Scissors for funsies

// Tracks the position of the tooltip div based on the cursor
document.addEventListener('mousemove', (pos) => {
    const offsetX = 10; 
    const offsetY = 20;
    tooltip.style.transform = `translate(${pos.pageX + offsetX}px, ${pos.pageY + offsetY}px)`;
    // tooltip.style.transform = `translate(200px, 200px)`;
});

const changes = document.querySelectorAll('li');
const tooltip = document.getElementById('tooltip');
const changeType = document.getElementById('changeType');
const changeAuthor = document.getElementById('changeAuthor');

changes.forEach(change => {
    // Makes the tooltip div visible and changes the text of it for which change you hover
    change.addEventListener('mouseover', (hover) => {
        if (hover.target.classList.contains('gameChange')) {
            changeType.innerHTML = 'This change applies to the <b>game</b>';
        } else if (hover.target.classList.contains('siteChange')) {
            changeType.innerHTML = 'This change applies to the <i>site</i>';
        }
        
        if (hover.target.classList.contains('J') && hover.target.classList.contains('Z')) {
            changeAuthor.innerHTML = '- Jacob & Zach-';
        } else if (hover.target.classList.contains('J')) {
            changeAuthor.innerHTML = '- Jacob -';
        } else if (hover.target.classList.contains('Z')) {
            changeAuthor.innerHTML = '- Zach -';
        }

        if (hover.target.classList.contains('fish')) {
            changeType.innerHTML = '~ fish ~';
            changeAuthor.innerHTML = '';
            tooltip.style.gridTemplateRows = "1fr";
            changeType.style.height = "100%";
            changeAuthor.style.height = "0px";
            changeType.style.display = "flex";
            changeType.style.justifyContent = "center";
            changeType.style.alignItems = "center";
        } else {
            tooltip.style.gridTemplateRows = "2fr 1fr";
            changeType.style.height = "20px";
            changeAuthor.style.height = "20px";
            changeType.style.display = "inline-block";
        }

        tooltip.style.opacity = 0.85;
    });

    // Hides the tooltip div again
    change.addEventListener('mouseout', () => {
        tooltip.style.opacity = 0;
    });
});
