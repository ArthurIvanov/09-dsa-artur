import React from "react";
import { GlobalStyle, lightTheme, darkTheme, Button } from "./lib";

import { ThemeProvider } from "styled-components";

function App() {
	const switcher = true;
	return (
		<ThemeProvider theme={switcher ? lightTheme : darkTheme}>
			<GlobalStyle/>
			<main>
				<Button />
				
				
			</main>
		</ThemeProvider>
	);
}

export default App;
