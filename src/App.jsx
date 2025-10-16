import Footer from "./components/Footer";
import Main from "./components/Main";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex justify-center items-center mt-10 mx-10 flex-1">
        <Main />
      </div>
      <Footer />
    </div>
  );
}

export default App;
