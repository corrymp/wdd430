export const metadata = {
    title: 'Hello',
    description: 'Hello there'
};

export default function RootLayout({ children }) {
    return (<html>
        <body>{children}</body>
    </html>);
}
