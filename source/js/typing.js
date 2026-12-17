document.addEventListener("DOMContentLoaded", () => {
            const codeElement = document.getElementById("portfolio-typing-code");

            // Code broken into colored segments to match your image
            const codeSegments = [
                { text: "class ContactForm extends Component", color: "code-yellow" },
                { text: "\n{\n    public $email = '';\n\n    public function save()\n    {\n        ", color: "" },
                { text: "// validate, store, notify", color: "code-gray" },
                { text: "\n        $this->validate();\n        Lead::create($this->all());}", color: "" }
            ];

            let segmentIndex = 0;
            let charIndex = 0;
            let currentSpan = null;

            const typingSpeed = 30;    // Speed per character (ms)
            const pauseBeforeLoop = 3500; // Wait 3.5 seconds before restarting

            function autoTypePortfolioCode() {
                if (segmentIndex < codeSegments.length) {
                    const currentSegment = codeSegments[segmentIndex];

                    // Create a colored <span> if starting a new segment
                    if (charIndex === 0) {
                        currentSpan = document.createElement("span");
                        if (currentSegment.color) {
                            currentSpan.className = currentSegment.color;
                        }
                        codeElement.appendChild(currentSpan);
                    }

                    // Add one character at a time
                    currentSpan.textContent += currentSegment.text.charAt(charIndex);
                    charIndex++;

                    if (charIndex < currentSegment.text.length) {
                        setTimeout(autoTypePortfolioCode, typingSpeed);
                    } else {
                        segmentIndex++;
                        charIndex = 0;
                        setTimeout(autoTypePortfolioCode, typingSpeed);
                    }
                } else {
                    // Finished typing: pause, clear, and loop automatically
                    setTimeout(() => {
                        codeElement.innerHTML = "";
                        segmentIndex = 0;
                        charIndex = 0;
                        autoTypePortfolioCode();
                    }, pauseBeforeLoop);
                }
            }

            autoTypePortfolioCode();
        });