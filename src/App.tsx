import React from "react";
import { GlobalStyle, lightTheme, darkTheme, CardComp, Card, ButtonLink } from "./lib";

import { ThemeProvider } from "styled-components";

function App() {
	const switcher = true;
	return (
		<ThemeProvider theme={switcher ? lightTheme : darkTheme}>
			<GlobalStyle/>
			<main>
				<Card  newsData="12.12.2026" badgeText="Важное" text="Составной компонент" buttonText="Next" />
				<CardComp appearance="green" footerStart={[<ButtonLink text="News" appearance="inverted"/>, <ButtonLink text="News" appearance="inverted"/>]}/>
			
			</main>
		</ThemeProvider>
	);
}

export default App;
