import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { BrowserRouter } from 'react-router-dom';

test('libs import', () => {
    expect(render).toBeDefined();
    expect(Provider).toBeDefined();
    expect(configureStore).toBeDefined();
    expect(BrowserRouter).toBeDefined();
});
