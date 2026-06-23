(function() {
    "use strict";

    // Wait for the DOM content to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {

        // Select the color box and the button using their IDs
        const colorBox = document.getElementById('color-box');
        const changeBtn = document.getElementById('change-color-btn');

        // Safeguard: if elements are missing, exit silently
        if (!colorBox || !changeBtn) {
            console.warn('Required elements (color-box or change-color-btn) not found.');
            return;
        }

        /**
         * Generates a random hexadecimal color code.
         * Example: "#a3f07b" or "#4c2e8a"
         * @returns {string} random hex color (7 characters, including #)
         */
        function getRandomColor() {
            const hexDigits = '0123456789ABCDEF';
            let color = '#';
            for (let i = 0; i < 6; i++) {
                const randomIndex = Math.floor(Math.random() * 16);
                color += hexDigits[randomIndex];
            }
            return color;
        }

        /**
         * Applies a random color to the color-box background.
         * Also updates the box shadow to match the new color (subtle effect).
         */
        function applyRandomColor() {
            const newColor = getRandomColor();
            colorBox.style.backgroundColor = newColor;

            // Optional: adapt shadow to new color for a polished feel
            // We use a semi-transparent version of the color
            try {
                const r = parseInt(newColor.slice(1, 3), 16);
                const g = parseInt(newColor.slice(3, 5), 16);
                const b = parseInt(newColor.slice(5, 7), 16);
                colorBox.style.boxShadow = `0 12px 28px rgba(${r}, ${g}, ${b}, 0.35)`;
            } catch (_) {
                // Fallback: keep default shadow if parsing fails
                colorBox.style.boxShadow = '0 12px 28px rgba(0,0,0,0.15)';
            }
        }

        // Set an initial random color on load (so the box doesn't stay static)
        applyRandomColor();

        // Attach click event listener to the button
        changeBtn.addEventListener('click', function() {
            applyRandomColor();
        });

        console.log('✅ Color Changer ready – click the button!');
    });
})();