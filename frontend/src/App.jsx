import React from "react";
import { AuthProvider } from "./contexts/AuthContext";
import Routes from "./Routes";

function App() {
  console.log("App component loaded"); // added log

  return (
    <AuthProvider>
      <div>
        {/* Added wrapper div */}
        <Routes />
      </div>
    </AuthProvider>
  );
}

export default App;