// src/app/layout.tsx

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      {/* Adding suppressHydrationWarning stops the Grammarly error */}
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}