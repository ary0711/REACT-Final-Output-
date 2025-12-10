import { useState } from "react";
import Car from "./components/Car";
import Bionote from "./components/Bionote";
import BionotePair from "./components/BionotePair";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [selectedPage, setSelectedPage] = useState(null);

  const handleLogin = () => setLoggedIn(true);

  const handleBack = () => setSelectedPage(null);

  return (
    <div className="app-wrapper">
      {!loggedIn ? (
        <Car onLogin={handleLogin} />
      ) : !selectedPage ? (
        <div className="page-select-wrapper">
          <h2 className="text-xl font-semibold mb-4">Choose Profile</h2>

          <div className="flex gap-4">
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded"
              onClick={() => setSelectedPage("mary")}
            >
              Mary Rose Bionote
            </button>

            <button
              className="px-4 py-2 bg-green-500 text-white rounded"
              onClick={() => setSelectedPage("partner")}
            >
              Kharen Revillas
            </button>
          </div>
        </div>
      ) : selectedPage === "mary" ? (
        <Bionote onBack={handleBack} />
      ) : (
        <BionotePair onBack={handleBack} />
      )}
    </div>
  );
}
