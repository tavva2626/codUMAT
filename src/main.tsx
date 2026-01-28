import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

console.log("Main script starting...");
try {
    const rootElement = document.getElementById("root");
    if (!rootElement) throw new Error("Root element not found");

    const root = createRoot(rootElement);
    root.render(<App />);
    console.log("React app mounted successfully");
} catch (error) {
    console.error("Failed to mount React app:", error);
    document.getElementById("root")!.innerHTML = `<div style="color: red; padding: 20px;">Failed to start app: ${error.message}</div>`;
}
