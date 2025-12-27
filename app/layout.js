import './globals.css'

export const metadata = {
  title: 'The Band Horizon',
  description: 'Rock-Driven. Energy-Powered. Horizon-Bound',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

