import './App.css'
import Home from "./Home";
import View from "./View";
import NavBar from "./NavBar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

	return (
	<>
		<BrowserRouter>
			<NavBar/>
			<Routes>
				<Route path="/"		element = { <Home/>	} />
				<Route path="/view"	element = { <View/>	} />
				<Route path="*"		element = { <Home/>	} />
			</Routes>
		</BrowserRouter>
	</>
	)
}
export default App