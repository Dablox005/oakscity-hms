#  OaksCity Hotel

A modern, full-featured room booking and management platform designed for **OaksCity Hotel** (a premium CityView property). This application is built with a cutting-edge web stack to handle seamless room reservations, user profiles, reviews, and secure checkout processing.

---

## Features

*   **Dynamic Room Browsing:** Clean, fully responsive layouts to view hotel rooms, features, and pricing.
*   **Secure Booking & Checkout:** Powered by Stripe for end-to-end payment processing.
*   **Flexible Authentication:** Guest and admin login flows integrated with NextAuth.
*   **Headless Content Management:** Fast and flexible room, booking, and review management using Sanity.io.
*   **User Dashboard:** A dedicated space for guests to view current bookings, track total amount spent, and leave dynamic ratings/reviews.

---

## Tech Stack

*   **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
*   **Database & CMS:** [Sanity](https://www.sanity.io/) (Headless CMS)
*   **Authentication:** [NextAuth.js](https://next-auth.js.org/)
*   **Payment Gateway:** [Stripe](https://stripe.com/)
*   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
*   **State Management & Fetching:** [SWR](https://swr.vercel.app/) & [Axios](https://axios-http.com/)

---

## Getting Started

Follow these steps to set up the project locally on your machine.

### 1. Clone & Install Dependencies

Clone the repository and install the project dependencies:

```bash
git clone <your-repo-url>
cd oakscity-hotels
npm install