import { Route, Routes } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import Login from "./components/Login";
import LandingPage from "./components/LandingPage";
import HomePage from "./components/homepage";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import ProtectedRoute from "./components/ProtectedRoute";
import AppInitializer from "./components/AppInitializer";
import AnalysisPage from "./components/AnalysisPage";
import HistoryPage from "./components/HistoryPage";

function App() {
  return (
    <Provider store={appStore}>
      <BrowserRouter basename="/">
        <AppInitializer>
          <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <HomePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analysis"
              element={
                <ProtectedRoute>
                  <AnalysisPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/history"
              element={
                <ProtectedRoute>
                  <HistoryPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </AppInitializer>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
