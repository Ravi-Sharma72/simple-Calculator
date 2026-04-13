function appendToDisplay(value) {
            document.getElementById('js-display').value += value;
        }

        function clearDisplay() {
            document.getElementById('js-display').value = '';
        }

        function calculateResult() {
            try {
                const expression = document.getElementById('js-display').value;
                const result = eval(expression);
                document.getElementById('js-display').value = result;
            } catch (error) {
                document.getElementById('js-display').value = 'Error: Meeeaaooow!!☠️';
            }
        }