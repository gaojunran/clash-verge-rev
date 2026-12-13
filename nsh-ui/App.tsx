import { mount } from "nsh";
import { Window } from "nsh/desktop";
import SettingsPage from "./src/SettingsPage";

mount(() => (
  <Window
    id="main"
    title="Clash Verge NSH"
    defaultSize={{ width: 960, height: 700 }}
    minSize={{ width: 600, height: 500 }}
  >
    <SettingsPage />
  </Window>
));
