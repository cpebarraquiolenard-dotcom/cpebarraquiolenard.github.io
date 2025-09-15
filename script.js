// Data for milestones
const milestones = {
  eniac: {
    title: "ENIAC (1945)",
    description: "The Electronic Numerical Integrator and Computer was the first general-purpose electronic computer. It replaced mechanical calculators and could perform thousands of calculations per second.",
    impact: "ENIAC revolutionized computing by introducing electronic processing, speeding up calculations from hours to seconds. It laid the groundwork for modern digital computers, enabling large-scale scientific and military computations never before possible."
  },
  transistors: {
    title: "Transistors (1947)",
    description: "Invented at Bell Labs, transistors replaced bulky vacuum tubes, providing smaller, more reliable, and energy-efficient circuits.",
    impact: "The transition to transistors increased computational speed, drastically reduced power consumption, and allowed the miniaturization of computers. This marked the shift from room-sized machines to more practical, commercial computers."
  },
  ic: {
    title: "Integrated Circuits (1958)",
    description: "Jack Kilby and Robert Noyce pioneered integrated circuits, combining multiple transistors on a single silicon chip.",
    impact: "Integrated circuits enabled massive increases in processing power while reducing size and cost. They powered the rise of personal computing and made electronics more affordable and accessible worldwide."
  },
  microprocessors: {
    title: "Microprocessors (1971)",
    description: "Intel introduced the first commercial microprocessor, the Intel 4004, placing a CPU’s functions on a single chip.",
    impact: "Microprocessors made computers faster, cheaper, and more accessible, paving the way for personal computers and embedded systems. They transformed industries and laid the foundation for modern PCs and smartphones."
  },
  gui: {
    title: "Graphical User Interface (1984)",
    description: "Popularized by Apple’s Macintosh, GUIs replaced text-based command systems with icons, windows, and visual navigation.",
    impact: "GUIs made computing accessible to non-technical users, expanding adoption worldwide. While requiring more processing power, they unlocked new creative, business, and educational applications."
  },
  www: {
    title: "World Wide Web (1991)",
    description: "Tim Berners-Lee created the World Wide Web, linking documents with hyperlinks and enabling global access to information.",
    impact: "The Web expanded computing beyond isolated machines into a global network, democratizing information and fueling the digital economy. It transformed communication, commerce, and knowledge-sharing forever."
  }
};

// DOM elements
const buttons = document.querySelectorAll(".milestone-btn");
const displayPanel = document.getElementById("display-panel");
const milestoneTitle = document.getElementById("milestone-title");
const milestoneDescription = document.getElementById("milestone-description");
const milestoneImpact = document.getElementById("milestone-impact");

// Event listeners
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.target;
    const milestone = milestones[key];

    // Fill content
    milestoneTitle.textContent = milestone.title;
    milestoneDescription.textContent = milestone.description;
    milestoneImpact.textContent = milestone.impact;

    // Show panel with animation
    displayPanel.classList.remove("hidden");
    displayPanel.classList.add("show");

    // GSAP animation for text
    gsap.fromTo(
      "#milestone-title",
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );
    gsap.fromTo(
      "#milestone-description",
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.6, delay: 0.2, ease: "power2.out" }
    );
    gsap.fromTo(
      "#milestone-impact",
      { opacity: 0, x: 20 },
      { opacity: 1, x: 0, duration: 0.6, delay: 0.4, ease: "power2.out" }
    );

    // Scroll smoothly to panel
    displayPanel.scrollIntoView({ behavior: "smooth" });
  });
});
