import { useState } from "react";
import "./App.css";

function App() {
  const [settingsData, setSettingsData] = useState({
    username: "",
    notificationFrequency: "daily",
    isTwoFactorEnabled: false,
    themePreference: "light",
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettingsData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Settings:", settingsData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className={`app ${settingsData.themePreference}`}>
      <h1>⚙️ SaaS Application Settings</h1>

      <form onSubmit={handleSubmit} className="settings-form">
        {/* Username */}
        <label>
          Username:
          <input
            type="text"
            name="username"
            value={settingsData.username}
            onChange={handleChange}
            placeholder="Enter your username"
          />
        </label>

        {/* Notification Frequency */}
        <label>
          Notification Frequency:
          <select
            name="notificationFrequency"
            value={settingsData.notificationFrequency}
            onChange={handleChange}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="never">Never</option>
          </select>
        </label>

        {/* Two Factor Authentication */}
        <label className="checkbox">
          <input
            type="checkbox"
            name="isTwoFactorEnabled"
            checked={settingsData.isTwoFactorEnabled}
            onChange={handleChange}
          />
          Enable Two-Factor Authentication
        </label>

        {/* Theme Preference */}
        <div className="radio-group">
          <span>Theme Preference:</span>
          <label>
            <input
              type="radio"
              name="themePreference"
              value="light"
              checked={settingsData.themePreference === "light"}
              onChange={handleChange}
            />
            Light
          </label>
          <label>
            <input
              type="radio"
              name="themePreference"
              value="dark"
              checked={settingsData.themePreference === "dark"}
              onChange={handleChange}
            />
            Dark
          </label>
        </div>

        <button type="submit">Save Settings</button>

        {isSaved && <p className="success">✅ Settings Saved Successfully!</p>}
      </form>
    </div>
  );
}

export default App;
