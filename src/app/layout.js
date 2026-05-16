import './globals.css'

export const metadata = {
  title: 'Suman Consultancy',
  description: 'Exceptional consulting services.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
