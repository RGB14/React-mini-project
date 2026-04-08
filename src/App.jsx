import Counter from "./components/Counter";
import UserForm from "./components/UserForm";

function App() {
  return (
    <div className="max-w-md mx-auto mt-10 space-y-6">
      <h1 className="text-2xl font-bold text-center">
       React Project 
      </h1>

      <Counter />
      <UserForm />
    </div>
  );
}

export default App;