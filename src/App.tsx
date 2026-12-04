import React from "react";
import { GlobalStyle, lightTheme, darkTheme } from "./lib/theme";
import { Placeholder } from "./lib/placeholder";
import { ThemeProvider } from "styled-components";

function App() {
	const switcher = false;
	return (
		<ThemeProvider theme={switcher ? lightTheme : darkTheme}>
			<GlobalStyle/>
			<main>
				<Placeholder text="Hello DSA!" />
			</main>
		</ThemeProvider>
	);
}

export default App;
