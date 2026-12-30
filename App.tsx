import React from 'react';
import Book from './components/Book';
import { buildPages } from './components/pages';

const PAGES = buildPages();

const App: React.FC = () => <Book pages={PAGES} />;

export default App;
