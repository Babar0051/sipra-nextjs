import "./globals.css";

export const metadata = {
  title: "SIPRA & COMPANY (PVT) LTD.",
  description:
    "Loss Adjusters and Assessors, Valuators, Shipment Inspectors, Engineering and Telecommunication Consultants",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
