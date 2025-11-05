import './globals.css'

export const metadata = {
  title: 'StyleHub - Premium Clothing Store',
  description: 'Discover the latest fashion trends and premium clothing',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
