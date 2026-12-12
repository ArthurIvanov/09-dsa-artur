import React from "react";
import { GlobalStyle, lightTheme, darkTheme, Button, Badge, ButtonLink } from "./lib";

import { ThemeProvider } from "styled-components";

function App() {
	const switcher = true;
	return (
		<ThemeProvider theme={switcher ? lightTheme : darkTheme}>
			<GlobalStyle/>
			<main>
				<Button />
				<ButtonLink appearance="primary" text="Primary" />
				<Badge text="New" appearance="blue" size="base"/>
			</main>
		</ThemeProvider>
	);
}

export default App;
