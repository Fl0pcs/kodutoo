const demoUsers = [
  {
    username: "admin_demo",
    email: "admin@example.com",
    role: "admin",
    personalNote: "Demo-admin, mitte päris süsteemikasutaja."
  },
  {
    username: "karl_demo",
    email: "karl@example.com",
    role: "user",
    personalNote: "Demo kasutaja."
  },
  {
    username: "opilane_demo",
    email: "student@example.com",
    role: "user",
    personalNote: "Demo õpilane."
  }
];

const { createApp } = Vue;

createApp({
  data() {
    return {
      currentPage: "login",
      username: "",
      password: "",
      message: "",
      loggedInUser: null,
      users: demoUsers,
      feedbackText: "",
      lastFeedback: "Tere tulemast! See on näidis."
    };
  },
  computed: {
    messageColor() {
      return this.message === "Sisselogimine õnnestus."
        ? "green"
        : "red";
    },
    isAdmin() {
      return this.loggedInUser && this.loggedInUser.role === "admin";
    }
  },
  methods: {
    navClass(page) {
      const base = "px-3 py-1 text-xs rounded border transition-colors";
      if (this.currentPage === page) {
        return base + " bg-blue-600 text-white border-blue-600";
      }
      return base + " bg-white text-slate-700 border-slate-300 hover:bg-slate-100";
    },
    login() {
      if (!this.username || !this.password) {
        this.message = "Palun sisesta kasutajanimi ja parool.";
        this.loggedInUser = null;
        return;
      }

      if (this.username === "demo" && this.password === "demo") {
        this.loggedInUser = this.users[0];
        this.message = "Sisselogimine õnnestus.";
        this.currentPage = "profile";
      } else {
        this.message = "Selles demoversioonis on päris autentimine välja lülitatud.";
        this.loggedInUser = null;
      }
    },
    logout() {
      this.loggedInUser = null;
      this.username = "";
      this.password = "";
      this.message = "";
      this.currentPage = "login";
    },
    submitFeedback() {
      const txt = this.feedbackText.trim();
      if (!txt) return;
      this.lastFeedback = txt;
      this.feedbackText = "";
    }
  },
  mounted() {
    console.log("Rakendus käivitus. Demo kasutajaid:", this.users.length);
  }
}).mount("#app");
