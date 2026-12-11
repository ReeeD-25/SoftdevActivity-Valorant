
  // ===== Agent Data =====

  const agents = {
    Jett: {
      image: "jett.jpg",
      description: "An agile duelist who excels at flanking and fast combat using her wind-based abilities.",
      skills: ["Cloudburst", "Updraft", "Tailwind", "Blade Storm"]
    },
    Phoenix: {
      image: "Phoenix.jfif",
      description: "He uses fire to heal himself and burn enemies, pushing with confidence and flair.",
      skills: ["Blaze", "Curveball", "Hot Hands", "Run It Back"]
    },
    Raze: {
      image: "Raze.jpg",
      description: "Explosives expert who dominates with high mobility and massive area damage.",
      skills: ["Boom Bot", "Blast Pack", "Paint Shells", "Showstopper"]
    },
    Neon: {
      image: "neon.jpg",
      description: "Speed-focused agent who rushes forward with lightning-fast reflexes and shocking energy.",
      skills: ["Fast Lane", "Relay Bolt", "High Gear", "Overdrive"]
    },
    Reyna: {
      image: "reyna.jpg",
      description: "A vampiric duelist who thrives on kills to sustain herself and dominate fights.",
      skills: ["Leer", "Devour", "Dismiss", "Empress"]
    },
    Sova: {
      image: "sova.jpg",
      description: "Reveals enemies and hunts them down with recon tech and his precision bow.",
      skills: ["Shock Bolt", "Owl Drone", "Recon Bolt", "Hunter’s Fury"]
    },
    Skye: {
      image: "skye.jpg",
      description: "Uses nature’s power to heal allies and scout enemies with her spirit animals.",
      skills: ["Regrowth", "Trailblazer", "Guiding Light", "Seekers"]
    },
    Fade: {
      image: "fade.jpg",
      description: "Uses shadows and fear to expose her enemies and track them relentlessly.",
      skills: ["Prowler", "Seize", "Haunt", "Nightfall"]
    },
    Breach: {
      image: "breach.jpg",
      description: "Unleashes earthquakes and shockwaves to disrupt defenses and open attacks.",
      skills: ["Aftershock", "Flashpoint", "Fault Line", "Rolling Thunder"]
    },
    Gekko: {
      image: "gekko.jpg",
      description: "Commands unique creatures that help clear sites and support his teammates.",
      skills: ["Mosh Pit", "Dizzy", "Wingman", "Thrash"]
    },
    Sage: {
      image: "sage.jpg",
      description: "The healer and protector, reviving allies and creating barriers to hold ground.",
      skills: ["Barrier Orb", "Slow Orb", "Healing Orb", "Resurrection"]
    },
    Chamber: {
      image: "chamber.jpg",
      description: "Elite marksman who uses custom weapons and traps to dominate the field.",
      skills: ["Trademark", "Headhunter", "Rendezvous", "Tour De Force"]
    },
    Killjoy: {
      image: "killjoy.jpg",
      description: "Tech genius who controls battle zones using bots, turrets, and traps.",
      skills: ["Nanoswarm", "Alarmbot", "Turret", "Lockdown"]
    },
    Cypher: {
      image: "cypher.jpg",
      description: "A master of surveillance who gathers intel through cameras and tripwires.",
      skills: ["Trapwire", "Cyber Cage", "Spycam", "Neural Theft"]
    },
    Brimstone: {
      image: "brimstone.jpg",
      description: "Deploys smokes and precision strikes to support and guide his team strategically.",
      skills: ["Stim Beacon", "Incendiary", "Sky Smoke", "Orbital Strike"]
    },
    Omen: {
      image: "omen.jpg",
      description: "A shadowy figure who manipulates darkness and teleports to confuse enemies.",
      skills: ["Shrouded Step", "Paranoia", "Dark Cover", "From The Shadows"]
    },
    Astra: {
      image: "astra.jpg",
      description: "Controls the cosmos itself to reshape battlefields with stars and gravity.",
      skills: ["Gravity Well", "Nova Pulse", "Nebula", "Astral Form / Cosmic Divide"]
    },
    Viper: {
      image: "viper.jpg",
      description: "Uses poison and chemicals to deny areas and control the pace of combat.",
      skills: ["Snake Bite", "Poison Cloud", "Toxic Screen", "Viper’s Pit"]
    }
  };

  // ===== Modal Elements =====
  const modal = document.getElementById("agentModal");
  const agentImage = document.getElementById("agentImage");
  const agentName = document.getElementById("agentName");
  const agentDescription = document.getElementById("agentDescription");
  const agentSkills = document.getElementById("agentSkills");
  const closeBtn = document.querySelector(".close-btn");

  // ===== Card Click Behavior =====
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      const name = card.querySelector("h3").innerText;
      const agent = agents[name];

      if (agent) {
        // Fill modal content
        agentImage.src = agent.image;
        agentName.innerText = name;
        agentDescription.innerText = agent.description;
       agentSkills.innerHTML = agent.skills
  .map(skill => {
    // If skill has an icon, render it
    if (skill.icon) {
      return `<li><img src="${skill.icon}"> ${skill.name}</li>`;
    }
    // If no icon, just show text
    return `<li>${skill}</li>`;
  })
  .join("");

        // Show modal
        modal.style.display = "flex";
        document.body.classList.add("modal-open");
        document.body.style.overflow = "hidden"; // disable scrolling
      }
    });
  });

  // ===== Close Modal =====
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "auto";
  });

  // Close when clicking outside modal box
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "auto";
    }
  });

