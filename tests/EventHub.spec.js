const { test, expect } = require("@playwright/test");

test('EventHub Test', async ({ page }) => {
    await page.goto("https://eventhub.rahulshettyacademy.com/login");

    const email = page.getByPlaceholder("you@email.com");
    const password = page.getByLabel("Password");
    const loginBtn = page.locator("#login-btn");

    const admin = page.getByRole("button", { name: "Admin" });
    const manageEvents = page.locator("[href='/admin/events']").first();
    const eventTitle = page.locator("#event-title-input");
    const eventTitleText = "Test Event " + Date.now();
    const description = page.locator("#admin-event-form textarea");
    const city = page.getByLabel("City");
    const venue = page.getByLabel("Venue");
    const eventDateAndTime = page.getByLabel("Event Date & Time");
    const priceInDollars = page.getByLabel("Price ($)");
    const totalSeats = page.getByLabel("Total Seats");
    const createEventBtn = page.locator("#add-event-btn");
    const eventCreatedMsg = page.getByText("Event created!");

    const events = page.locator("[href='/events']").first();
    const eventCards = page.locator("[data-testid='event-card']");
    const createdEvent = page.locator("[data-testid='event-card']").filter({ hasText: eventTitleText });
    const seatsBeforeBooking = page.locator("[data-testid='event-card']").filter({ hasText: eventTitleText }).getByText(" seats available");
    const bookNowBtn = page.locator("[data-testid='event-card']").filter({ hasText: eventTitleText }).locator("[data-testid='book-now-btn']");
    const seatsAfterBooking = page.locator("[data-testid='event-card']").filter({ hasText: eventTitleText }).getByText(" seats available");

    const defaultQuantity = page.locator("#ticket-count");
    const fullName = page.getByLabel("Full Name");
    const emailForBooking = page.locator("#customer-email");
    const phoneNumber = page.getByPlaceholder("+91 98765 43210");
    const confirmBookingBtn = page.locator(".confirm-booking-btn");

    const bookingReferenceNumber = page.locator(".booking-ref");
    const viewMyBookingsLink = page.getByRole("link", { name: "View My Bookings" });

    const bookingCards = page.locator("#booking-card");


    await email.fill("automation@demo.com");
    await password.fill("Demo@123");
    await loginBtn.click();

    await page.waitForLoadState('networkidle');
    await expect(page.getByRole("link", { name: "Browse Events →" })).toBeVisible();
    await admin.click();
    await manageEvents.click();
    await eventTitle.fill(eventTitleText);
    await description.fill("This is a test event created by Playwright automation script.");
    await city.fill("Pune");
    await venue.fill("Soham Dining Hall, J M Road, Pune");

    await eventDateAndTime.pressSequentially("01-01-2027", { delay: 150 });
    await page.keyboard.press('Tab');
    await eventDateAndTime.pressSequentially("10:00PM", { delay: 150 });

    await priceInDollars.fill("100");
    await totalSeats.fill("50");
    await createEventBtn.click();
    await expect(eventCreatedMsg).toBeVisible();

    await page.waitForTimeout(5000);
    await events.click();

    await eventCards.first().waitFor();
    await expect(createdEvent).toContainText(eventTitleText, { timeout: 5000 });
    const seatsBefore = await seatsBeforeBooking.textContent();
    console.log("Seats before booking: " + seatsBefore.split(" ")[0]);
    await bookNowBtn.click();

    await page.waitForLoadState('networkidle');
    await expect(defaultQuantity).toHaveText("1");
    await fullName.fill("Test User 1");
    await emailForBooking.fill("testuser1@example.com");
    await phoneNumber.fill("+91 86984 48989");
    await confirmBookingBtn.click();

    await page.waitForLoadState('networkidle');
    await bookingReferenceNumber.first().waitFor();
    await expect(bookingReferenceNumber.first()).toBeVisible();
    const bookingRef = await bookingReferenceNumber.innerText();
    console.log("Booking Reference Number: " + bookingRef);
    await viewMyBookingsLink.click();

    await page.waitForLoadState('networkidle');
    await bookingCards.first().waitFor();
    expect(page.url()).toEqual("https://eventhub.rahulshettyacademy.com/bookings");
    await expect(bookingCards.first()).toBeVisible();

    const matchingBookingCard = bookingCards.locator(".booking-ref").filter({ hasText: bookingRef });
    await expect(matchingBookingCard).toBeVisible();
    await expect(matchingBookingCard).toContainText(bookingRef);

    await events.click();
    await eventCards.first().waitFor();

    await expect(createdEvent).toContainText(eventTitleText, { timeout: 5000 });
    await expect(createdEvent).toBeVisible();
    const seatsAfter = await seatsAfterBooking.textContent();
    console.log("Seats after booking: " + seatsAfter.split(" ")[0]);
    expect(Number(seatsAfter.split(" ")[0])).toEqual(Number(seatsBefore.split(" ")[0]) - 1);



});