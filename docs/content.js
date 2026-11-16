/* Public product guides. Keep capability claims aligned with the application. */
window.RIZZOTO_GUIDES = [
  {
    id: 'overview',
    group: 'Start here',
    title: 'What is Rizzoto?',
    label: 'Product overview',
    description:
      'Understand the product, who it is for and how restaurant and hotel operations connect.',
    body: `<h2 id="the-product">One workspace for service</h2>
      <p>Rizzoto is a business operations product for restaurants, cafés and cloud kitchens, with an inbuilt hotel property management system (PMS). A restaurant can use its POS independently. A business with rooms can add hotel operations to its locations.</p>
      <p>The restaurant side connects menu setup, table orders, kitchen order tickets, bills, payments, stock and reporting. The hotel side connects room setup, reservations, reception, guest accounts, housekeeping and daily closing.</p>
      <h2 id="who-uses-it">Who uses it?</h2>
      <div class="table-wrap"><table><thead><tr><th>Team member</th><th>Typical work</th></tr></thead><tbody><tr><td>Owner or manager</td><td>Set up locations, review operations and assign staff access.</td></tr><tr><td>Cashier or waiter</td><td>Take orders, send items to the kitchen and settle bills where permitted.</td></tr><tr><td>Kitchen team</td><td>View kitchen tickets and update preparation status.</td></tr><tr><td>Hotel front desk</td><td>Manage bookings, check guests in and out, and collect guest payments.</td></tr><tr><td>Housekeeping</td><td>Keep room cleaning status up to date.</td></tr></tbody></table></div>
      <h2 id="how-it-connects">How the pieces connect</h2>
      <p>An <strong>outlet</strong> is a business location. Restaurant orders belong to an outlet. A hotel branch is attached to an outlet and has its own rooms, reservations and hotel business date. Staff access can be limited to assigned outlets.</p>
      <p>A checked-in guest can have an eligible restaurant bill transferred to their room account. That charge becomes part of the guest's folio; it is not a second cash collection.</p>
      <h2 id="choose-your-path">Choose your starting point</h2>
      <ul><li><strong>Restaurant or café:</strong> start with <a href="#/getting-started">business setup</a>, then add your menu and tables.</li><li><strong>Hotel with a restaurant:</strong> set up the outlet, then open <a href="#/hotel">Hotel</a> to create the branch and rooms.</li><li><strong>Joining a team:</strong> read <a href="#/staff">staff access</a> before your first shift.</li></ul>
      <div class="callout"><strong>Read this guide as a product handbook</strong><p>Examples describe workflows, not live customer records. Available actions depend on your role, outlet assignments and the version your business is running. See <a href="#/scope">scope and limitations</a> for what is not included.</p></div>`,
  },
  {
    id: 'getting-started',
    group: 'Start here',
    title: 'Set up your business',
    label: 'Getting started',
    description:
      'A practical first-time setup, from owner sign-in to your first order or reservation.',
    body: `<h2 id="before-you-start">Before you start</h2><p>Keep your business name, contact details, location, menu prices and relevant tax information ready. Hotel owners should also prepare room numbers, room categories, capacity and nightly rates.</p>
      <h2 id="owner-sign-in">1. Sign in as the owner</h2><p>Open Rizzoto and select <strong>Owner</strong> on the sign-in screen. Enter your email address, request the login code and verify it. A new owner continues to business onboarding; an existing owner returns to their workspace.</p><p>Use an email account you control and can access during setup. Staff use a separate login with a business code, employee ID and password.</p>
      <h2 id="business-location">2. Create your business and location</h2><p>Complete onboarding with the owner's details, business name, business type and location. Review the active outlet before entering operational data: orders, stock and rooms need to belong to the correct location.</p>
      <h2 id="restaurant-setup">3. Prepare the restaurant</h2><ol><li>Open <strong>Menu</strong>. Add categories, items, prices, applicable taxes and any variants or add-ons.</li><li>Open <strong>Tables</strong>. Create floor areas and table names for dine-in service.</li><li>Open <strong>Staff</strong>. Create individual accounts and assign suitable roles and outlets.</li><li>If you track ingredients, add stock items, units and recipes in <strong>Inventory</strong>.</li><li>If you use the Windows counter app, configure the relevant devices and printers before service.</li></ol>
      <h2 id="hotel-setup">4. Add hotel operations if needed</h2><p>Open the <strong>Hotel</strong> tab in the workspace. Use <strong>Add hotel branch</strong> to enable an existing location or create a new location where your permissions allow it. Add room types, rates and room numbers in the hotel workspace. You do not need to leave for general business Settings to begin hotel setup.</p>
      <h2 id="first-service">5. Walk through your first service</h2><p>Before taking customer orders, confirm that the team can sign in, see the correct outlet, send a KOT, find it in the kitchen and complete the intended billing flow. For a hotel, check room availability and the booking-to-checkout flow too.</p><div class="callout"><strong>Use a separate trial location for practice</strong><p>Saved orders, payments and reservations are business records. Do not use invented transactions in your actual operating location just to explore buttons.</p></div>`,
  },
  {
    id: 'daily-workflow',
    group: 'Start here',
    title: 'A working day in Rizzoto',
    label: 'Daily workflow',
    description: 'Opening, serving and closing checklists for the counter and hotel front desk.',
    body: `<h2 id="before-opening">Before opening</h2><ul><li>Confirm the correct outlet or hotel branch.</li><li>Sign in with your own staff account and check your access.</li><li>Check the counter, kitchen screen, printers and connection.</li><li>Open the cash shift with the actual opening amount if your role manages shifts.</li><li>Review unavailable menu items and stock concerns.</li><li>At reception, review arrivals, staying guests, due departures and room readiness.</li></ul>
      <h2 id="during-service">During service</h2><p>Use the POS to record orders and send kitchen tickets. Record the actual payment method when settling a bill. Keep kitchen ticket status current so the floor knows what is ready.</p><p>At the hotel, record reservations before allocating a room, check in guests only when a room is ready, and keep guest charges and payments in the folio. Mark rooms according to their actual cleaning condition.</p>
      <h2 id="before-closing">Before closing</h2><ol><li>Review open orders, unpaid bills and unresolved guest accounts.</li><li>Check payments against the actual cash, card and UPI collections.</li><li>Record authorised cash movements and close the cash shift using the counted cash.</li><li>Review sales and payment reports for the selected outlet and date range.</li><li>If the counter was offline, confirm queued changes have synced before shutting down the hub.</li><li>For the hotel, complete the appropriate business-day closing after reviewing night charges and guest accounts.</li></ol>
      <h2 id="two-closings">Cash shift versus hotel day</h2><p>A <strong>cash shift</strong> tracks counter cash activity. A <strong>hotel business-day close</strong> posts eligible nightly room charges and advances the hotel's business date. They are separate operations; one does not replace the other.</p><div class="callout"><strong>Reconcile before you close</strong><p>A report shows what was recorded. Always compare it with actual collections and resolve unexplained differences with the owner or manager.</p></div>`,
  },
  {
    id: 'menu',
    group: 'Restaurant',
    title: 'Menu, prices & tables',
    label: 'Menu & tables',
    description: 'Build the menu and floor layout your team will use during service.',
    body: `<h2 id="categories-items">Organise categories and items</h2><p>Open <strong>Menu</strong> to create categories such as Beverages, Starters and Main Course. Add each item with its name, base price, food type and applicable tax configuration. Short codes can help the counter find frequently ordered items.</p>
      <h2 id="variants-addons">Variants and add-ons</h2><p>Use variants when an item has different portions or sizes, such as half and full. Use modifier groups for choices or extras. Review the resulting price before using the item during service.</p><p>Item names, variants and selected extras help the kitchen understand what was ordered. Keep them short and unambiguous.</p>
      <h2 id="taxes">Taxes and availability</h2><p>Check the tax group and whether the outlet's prices include tax. Rizzoto calculates bill totals from this configuration. Use the outlet's menu availability controls when an item cannot currently be sold.</p><div class="callout"><strong>Your configuration determines the bill</strong><p>Have the business's accountant confirm tax rates and invoice details. The software does not automatically establish your tax obligations.</p></div>
      <h2 id="floor-tables">Create areas and tables</h2><p>Open <strong>Tables</strong> to add floor areas and tables with clear names and capacities. Use names your waiters already recognise, such as Ground Floor / T1. A dining table identifies a service location; it does not currently create a customer scan-and-order QR flow.</p>
      <h2 id="check-before-service">Check before service</h2><ul><li>Can staff find the item quickly?</li><li>Are the size, extras, price and tax correct?</li><li>Do the active outlet and table match the customer's location?</li><li>Does the kitchen receive a clear item description?</li></ul>`,
  },
  {
    id: 'pos',
    group: 'Restaurant',
    title: 'Take an order & settle a bill',
    label: 'Orders & billing',
    description: 'Follow an order from the POS through kitchen preparation to payment.',
    body: `<h2 id="start-order">Start an order</h2><p>Open <strong>Open POS</strong> and confirm the active outlet. Choose the order type supported by your service, such as dine-in, takeaway or delivery. For dine-in, select the appropriate table and record guest or customer details where needed.</p>
      <h2 id="add-items">Add items and send the KOT</h2><ol><li>Find the menu item and choose its variant or modifiers.</li><li>Check quantities and any preparation notes.</li><li>Review the order, then send it to the kitchen.</li><li>If the guest orders more later, add the new items and send the next KOT.</li></ol><p><strong>KOT</strong> means kitchen order ticket: the preparation instruction sent to the kitchen. A KOT is not a payment receipt.</p>
      <h2 id="bill-payment">Bill and collect payment</h2><p>Review the items, discounts, taxes and total before billing. Record the payment method and amount actually received. Cash, card and UPI entries describe how you collected money; recording a UPI payment does not itself transfer money through a payment gateway.</p><p>Only roles with the required permissions can settle bills, give discounts, cancel sent items or void a bill. Ask an authorised colleague when a restricted action is necessary.</p>
      <h2 id="room-charge">When the customer is a hotel guest</h2><p>If the order is eligible for room charging, transfer its billed amount to the correct checked-in reservation. Confirm the guest and room first. The amount is then collected through the guest account rather than recorded as restaurant cash.</p><p>Read <a href="#/guest-billing">guest accounts and room charges</a> before using this flow.</p>
      <h2 id="corrections">Corrections and uncertain payments</h2><p>If a screen fails while saving, reopen the order and inspect its existing state before attempting the same operation again. Never assume that a failed screen means no payment was saved. Keep a reason for cancellations or voids and reconcile any adjustment with the manager.</p>`,
  },
  {
    id: 'kitchen',
    group: 'Restaurant',
    title: 'Run the kitchen screen',
    label: 'Kitchen & KOTs',
    description: 'Help the floor and kitchen follow the same preparation queue.',
    body: `<h2 id="open-kitchen">Open the right kitchen</h2><p>Open <strong>Kitchen screen</strong> using a staff account with kitchen access. Check the outlet before preparing anything. Tickets come from orders sent by the floor or counter.</p>
      <h2 id="ticket-flow">Work through the tickets</h2><ol><li>Read the ticket's table or order reference.</li><li>Check item quantities, variants, extras and notes.</li><li>Update preparation status as work progresses.</li><li>Mark prepared items ready through the available action.</li><li>The floor can record serving where its role allows it.</li></ol>
      <h2 id="changes">Extra items and cancellations</h2><p>Additional items can arrive on a later KOT. Read each ticket carefully instead of assuming it repeats the original order. If a ticket changes or an item is cancelled, confirm the current order before continuing preparation.</p>
      <h2 id="missing-ticket">If a ticket does not appear</h2><ul><li>Confirm that the order was actually sent to the kitchen.</li><li>Check the outlet and any active station or view filters.</li><li>Check connectivity and refresh the kitchen screen.</li><li>For a local Windows hub, confirm the counter PC and hub are running.</li></ul><p>Do not create a duplicate order simply to force a kitchen ticket to appear.</p>`,
  },
  {
    id: 'inventory',
    group: 'Restaurant',
    title: 'Stock, recipes & purchases',
    label: 'Inventory & purchases',
    description: 'Connect the dishes you sell to ingredients and the stock you receive.',
    body: `<h2 id="stock-items">Set up ingredients and units</h2><p>Use <strong>Inventory</strong> to maintain ingredients and stock at the correct outlet. Choose units consistently. For example, receiving an ingredient in kilograms and using it in grams requires the corresponding unit setup; inconsistent units make stock balances misleading.</p>
      <h2 id="recipes">Connect recipes to menu items</h2><p>A recipe describes the ingredient quantities used for a menu item. Where configured, the order workflow posts the corresponding stock movements. Check the recipe quantities against the kitchen's actual portions before relying on automatic deductions.</p>
      <h2 id="purchases">Record purchases</h2><p>Use <strong>Purchases</strong> to manage vendors and purchase records. Enter the correct outlet, ingredient, unit, quantity and purchase cost. Review the document before posting or receiving stock through the available workflow.</p>
      <h2 id="reconcile-stock">Count and reconcile</h2><p>Compare recorded stock with physical stock. Record adjustments with a clear reason rather than changing recipes to conceal a shortage. Investigate unit errors, missing receipts, cancellations and unrecorded wastage when figures differ.</p><div class="callout"><strong>Stock accuracy needs consistent use</strong><p>Software cannot infer physical deliveries or actual portion sizes. Your balances are only as reliable as the recipes, receipts and adjustments your team records.</p></div>`,
  },
  {
    id: 'hotel',
    group: 'Hotel PMS',
    title: 'Set up your hotel branch',
    label: 'Hotel setup',
    description:
      'Add hotel operations inside the workspace, then create rooms, categories and rates.',
    body: `<h2 id="open-hotel">Start in the Hotel tab</h2><p>Open <strong>Hotel</strong> from the workspace. The dashboard route is <code>/dashboard/hotel</code>; the POS can also show the hotel workspace within its Hotel tab. Start setup here rather than navigating to general business Settings.</p>
      <h2 id="add-branch">Add a hotel branch</h2><ol><li>Select <strong>Add hotel branch</strong>.</li><li>Choose an existing location that does not already have a hotel, or create a new location if your permissions allow it.</li><li>Enter the hotel branch name. For a new location, complete the branch code, city, state and other requested details.</li><li>Save the branch, then confirm it is selected in the hotel branch selector.</li></ol><p>Different locations can have separate hotel branches. Switch the branch before managing its rooms or reservations. A staff member's access still follows their assigned locations and role.</p>
      <h2 id="room-types">Add room types and rates</h2><p>In <strong>Hotel settings</strong>, add room types such as Standard or Deluxe. Set capacity, nightly rate and tax percentage. Then create individual rooms, each with a room number and room type.</p><p>A room type describes the category and rate. A room is the specific physical unit allocated to a reservation.</p>
      <h2 id="ready-for-bookings">Prepare for your first booking</h2><ul><li>Check room numbers and capacities.</li><li>Confirm rates and taxes with the owner.</li><li>Mark rooms according to their actual readiness.</li><li>Give reception and housekeeping staff the appropriate roles and outlet access.</li><li>Confirm the hotel's business date before posting activity.</li></ul><div class="callout"><strong>Rates are agreed per reservation</strong><p>Existing reservations retain their recorded rate when a room type's rate is changed later. Review the reservation's figures rather than assuming a new room-type rate rewrites existing stays.</p></div>`,
  },
  {
    id: 'reservations',
    group: 'Hotel PMS',
    title: 'Reservations, check-in & checkout',
    label: 'Reservations & stays',
    description: 'Manage a stay from booking and room allocation to a settled checkout.',
    body: `<h2 id="reception">Use Reception and the calendar</h2><p><strong>Reception</strong> brings arrivals, staying guests, departures and bookings together. Choose the reception date and use guest name, phone or room search to find a stay. Use <strong>Room calendar</strong> to review availability across dates.</p>
      <h2 id="new-booking">Create a booking</h2><ol><li>Select the correct hotel branch and choose <strong>New booking</strong>.</li><li>Enter arrival and departure dates, guest count and an available room.</li><li>Record the guest's name and phone, plus email or notes where useful.</li><li>Review the reservation and save it.</li></ol><p>Dates, room capacity and overlapping active reservations are checked. Departure must be after arrival. If another booking claims the room while you are saving, review availability and select an alternative.</p>
      <h2 id="check-in">Check in</h2><p>Open the reservation and verify that the guest, dates and room are correct. The assigned room must be ready for arrival. If it is dirty or blocked, arrange cleaning or a suitable room change rather than bypassing its actual status.</p>
      <h2 id="changes-cancellations">Room moves, extensions and cancellation</h2><p>Use the reservation's available actions to change rooms or departure dates. The new allocation must remain available. A room move can leave the previous room requiring cleaning. Use cancellation or no-show with a clear reason when the guest will not stay.</p>
      <h2 id="checkout">Check out</h2><ol><li>Review the guest folio, room nights and any restaurant or additional charges.</li><li>Collect and record the outstanding amount through the authorised billing actions.</li><li>Complete checkout only after the account is settled.</li><li>The vacated room becomes <strong>DIRTY</strong>; housekeeping prepares it before the next guest.</li></ol><p>Read <a href="#/guest-billing">guest billing</a> for payments, refunds and restaurant transfers.</p>`,
  },
  {
    id: 'guest-billing',
    group: 'Hotel PMS',
    title: 'Guest accounts & restaurant charges',
    label: 'Guest billing',
    description: 'Understand the folio, room-night charges, payments and room transfers.',
    body: `<h2 id="folio">What is a folio?</h2><p>A <strong>folio</strong> is the guest's account for a reservation. It brings charges, payments, credits and refunds together so reception can see what has been posted and what remains due.</p><div class="table-wrap"><table><thead><tr><th>Entry</th><th>Meaning</th></tr></thead><tbody><tr><td>Room night</td><td>The recorded nightly charge and tax for the stay.</td></tr><tr><td>Extra charge</td><td>An additional item or service posted with a description.</td></tr><tr><td>Restaurant charge</td><td>A restaurant bill transferred to the stay.</td></tr><tr><td>Payment</td><td>Money received from the guest, recorded with its method.</td></tr><tr><td>Refund / credit</td><td>An authorised adjustment to the account; review the reason and effect before saving.</td></tr></tbody></table></div>
      <h2 id="restaurant-transfer">Charge a restaurant bill to a room</h2><ol><li>Confirm that the restaurant order and hotel stay belong to the appropriate branch.</li><li>Choose the eligible checked-in reservation and verify the guest and room.</li><li>Transfer the bill through the room-charge action.</li><li>Review the folio to confirm the restaurant amount appears.</li></ol><p>A room transfer is <strong>not a cash payment</strong>. Do not also mark the same amount as restaurant cash unless a separate, real collection needs to be recorded through the correct workflow. A checked-out stay or one with room charging disabled cannot receive a new room charge.</p>
      <h2 id="collect-payment">Collect and record payment</h2><p>Check the amount due and choose the actual payment method. A recorded card or UPI payment is an accounting entry, not an automatic gateway transaction. Confirm the money was received separately.</p><p>If saving is interrupted, reopen the folio and inspect the entries before retrying. Refunds require the correct permission and cannot exceed the eligible collected amount.</p>
      <h2 id="balance">Posted and estimated balances</h2><p>Some room-night charges may be posted during hotel day closing or checkout. An estimated balance can therefore include room nights that are not yet posted as individual folio entries. Review the checkout balance before promising the guest that the account is fully settled.</p>`,
  },
  {
    id: 'housekeeping',
    group: 'Hotel PMS',
    title: 'Housekeeping & hotel day closing',
    label: 'Housekeeping & closing',
    description: 'Keep room readiness accurate and close completed hotel business days.',
    body: `<h2 id="room-status">Room readiness</h2><p>Open <strong>Housekeeping</strong> in the correct hotel branch. Use the room's actual condition to update its status.</p><div class="table-wrap"><table><thead><tr><th>Status</th><th>Use it when</th></tr></thead><tbody><tr><td>READY</td><td>The room has been prepared and is ready for the next eligible check-in.</td></tr><tr><td>DIRTY</td><td>The room needs cleaning, including after checkout.</td></tr><tr><td>MAINTENANCE</td><td>The room is blocked for repairs or maintenance.</td></tr></tbody></table></div><p>A room's cleaning status and its reservation occupancy are different concepts. Marking a room ready does not check a guest out or settle their account.</p>
      <h2 id="cleaning-handover">Cleaning handover</h2><ol><li>Review dirty and blocked rooms.</li><li>Complete the actual room cleaning or maintenance work.</li><li>Update the room status and add a useful note where needed.</li><li>Reception checks readiness before allocating a guest at check-in.</li></ol>
      <h2 id="hotel-day">The hotel business day</h2><p>Hotel operations use a business date. It may differ from the calendar date if a prior day has not been closed. Review guest accounts and the current hotel business date before completing the day-close action.</p>
      <h2 id="close-day">Close a completed day</h2><p>An authorised hotel manager or night auditor can review the hotel report and close the appropriate completed day. Eligible room-night charges are posted as part of the workflow. Do not attempt to close future days or assume the hotel's day close also closes the restaurant's cash shift.</p><div class="callout"><strong>Give housekeeping only the access it needs</strong><p>The Cleaner and Housekeeping roles are intended for room-status work. Reception, payments and hotel configuration require separate permissions.</p></div>`,
  },
  {
    id: 'staff',
    group: 'Business operations',
    title: 'Staff, roles & access',
    label: 'Staff & permissions',
    description:
      'Give every person their own login and access appropriate to their responsibilities.',
    body: `<h2 id="staff-login">Individual staff accounts</h2><p>The owner signs in by email code. Staff use the business code, employee ID and password provided by their business. PIN-based access on a registered till depends on device setup.</p><p>Open <strong>Staff</strong> with the required access to add staff, select their role and assign their outlets. Do not share the owner's login across the team.</p>
      <h2 id="restaurant-roles">Restaurant roles</h2><div class="table-wrap"><table><thead><tr><th>Role</th><th>Typical default responsibilities</th></tr></thead><tbody><tr><td>Owner</td><td>Business setup and full owner administration.</td></tr><tr><td>Manager</td><td>Broad day-to-day operations, subject to owner-only protections.</td></tr><tr><td>Cashier</td><td>Orders, bill settlement, discounts and cash shifts.</td></tr><tr><td>Waiter</td><td>Take orders and send kitchen tickets.</td></tr><tr><td>Chef</td><td>Use the kitchen display.</td></tr></tbody></table></div>
      <h2 id="hotel-roles">Hotel roles</h2><div class="table-wrap"><table><thead><tr><th>Role</th><th>Typical default responsibilities</th></tr></thead><tbody><tr><td>Hotel Manager</td><td>Hotel configuration, reception, billing, housekeeping, reports and day closing.</td></tr><tr><td>Receptionist</td><td>Reservations, check-in/out and guest payments.</td></tr><tr><td>Cleaner / Housekeeping</td><td>Room cleaning status.</td></tr><tr><td>Night Auditor</td><td>Guest accounts, payments, reports and hotel day closing.</td></tr></tbody></table></div>
      <h2 id="outlet-scope">Roles and locations work together</h2><p>A role defines which actions a person may perform. Outlet assignments define where they may perform them. When someone cannot find a branch or action, check both rather than giving them the owner's credentials.</p><p>Owners can manage custom roles. Owner-account protections and owner-only role administration still apply even when another role has broad operational permissions. Default roles may have been customised by the owner; check the actual permissions in your business.</p>
      <h2 id="access-hygiene">When a person changes jobs or leaves</h2><ul><li>Review their role and outlet assignments.</li><li>Deactivate access when it is no longer needed.</li><li>Keep individual passwords and PINs private.</li><li>Sign out on shared devices when handing over.</li></ul><p>A disconnected device cannot receive remote access changes immediately. Read the <a href="#/offline">offline guide</a> before relying on offline access.</p>`,
  },
  {
    id: 'reports',
    group: 'Business operations',
    title: 'Reports, customers & activity',
    label: 'Reports & records',
    description: 'Understand recorded sales, collections, guest accounts and business changes.',
    body: `<h2 id="sales-reports">Review sales in context</h2><p>Open <strong>Reports</strong> with report access, choose a date range and check the outlet filter. Sales reporting includes recorded totals, discounts, taxes, service charges, order counts and breakdowns such as payment method or order type.</p><p>Use item reporting to review sold quantities and categories. Tax reporting helps review recorded taxable amounts and invoices. Export the available CSV where you need to work with the data outside the product.</p>
      <h2 id="customers">Customer records</h2><p>Use <strong>Customers</strong> to review recorded customer information and order history within your access scope. Where customer credit is used, distinguish a billed sale from money actually collected.</p>
      <h2 id="hotel-reports">Hotel reports</h2><p>Open <strong>Reports</strong> inside the selected hotel branch to review its hotel activity. Keep the hotel business date in mind when comparing room charges, guest balances and day closings with calendar-date reports.</p>
      <h2 id="activity">Activity and accountability</h2><p>The <strong>Activity</strong> screen helps review recorded actions and changes. It is useful when investigating adjustments such as price changes or billing actions. Ask the relevant staff member to explain a difference rather than assuming an entry tells the entire story.</p>
      <h2 id="reconciliation">Sales are not the same as collections</h2><p>A room transfer or customer-credit sale can be recorded without collecting cash at that moment. Reconcile payment records with actual cash, card and UPI collections, and use guest or customer accounts to explain amounts still due.</p><div class="callout"><strong>Reporting depends on the selected scope</strong><p>Check the outlet, date range, business date and sync status before concluding that a sale or payment is missing.</p></div>`,
  },
  {
    id: 'offline',
    group: 'Business operations',
    title: 'Windows app, printing & offline use',
    label: 'Windows & offline',
    description: 'Understand the counter app, local hub and the limits of disconnected operation.',
    body: `<h2 id="windows-counter">The Windows counter app</h2><p>The Windows app opens Rizzoto on the counter PC and can run the business's local hub. Configure the correct cloud website and printers in desktop settings. Closing the app window can leave the hub running in the system tray; quitting the app stops it.</p>
      <h2 id="local-hub">Connect the floor and kitchen</h2><p>A configured local hub lets tablets and the kitchen screen use the counter's local address. LAN access requires HTTPS with a certificate trusted by the counter and connected devices. Without that setup, the hub is limited to the counter PC.</p><p>Devices need network access to the counter, and the counter must remain powered on with the hub running. A cloud-hosted website alone is not a replacement for this local network setup.</p>
      <h2 id="offline-operation">What happens when the internet drops?</h2><p>The configured hub can use previously available menu, order and session data to support restaurant POS and kitchen work, and queue supported changes for replay when the connection returns. Offline access requires a previously authorised session; it is not a way to create a new owner account while disconnected.</p><p>Cloud-granted offline access is limited to at most <strong>12 hours</strong>, and cannot outlive the session's own expiry. Signing out requires a fresh online sign-in. Do not assume hotel reservations, guest payments, reports or business setup work offline.</p>
      <h2 id="reconnect">When connectivity returns</h2><ol><li>Keep the counter and hub running.</li><li>Allow pending changes to replay and inspect sync status.</li><li>Review unresolved or unsynced records before repeating transactions.</li><li>Confirm cloud orders and payments before closing the working day.</li></ol>
      <h2 id="printing-updates">Printing and app updates</h2><p>Choose supported bill and KOT printers through the Windows app settings. Verify actual printer connections before service. Browser printing and silent desktop printing have different setup requirements.</p><p>Update-enabled desktop builds can download releases in the background and apply them on restart or through the available restart-to-update action. Your installed build and update configuration determine whether this is enabled.</p><div class="callout"><strong>Offline support needs preparation</strong><p>Install and configure the hub, devices, trusted HTTPS and printers while online. Do not wait for an outage to discover whether the local setup works.</p></div>`,
  },
  {
    id: 'faq',
    group: 'Reference',
    title: 'Frequently asked questions',
    label: 'Common questions',
    description: 'Quick answers to common setup and day-to-day questions.',
    body: `<h2 id="setup-questions">Setup and access</h2><details><summary>Do I need a hotel to use Rizzoto?</summary><p>No. The restaurant POS can be used independently. Add hotel operations only for locations that need rooms and reservations.</p></details><details><summary>Do I need to open general Settings to create my hotel?</summary><p>No. Open the Hotel tab and choose Add hotel branch. Room types, rates and rooms are managed within the hotel workspace.</p></details><details><summary>Can an owner add hotel branches in different cities?</summary><p>Hotel setup can use an existing outlet or create a new location where permitted. Each branch has its own rooms and stays. Staff still need access to the relevant locations.</p></details><details><summary>Why can a staff member not see a button or location?</summary><p>Check their role permissions and outlet assignments. Some administration is reserved for the owner even when a staff role has broad permissions.</p></details>
      <h2 id="service-questions">Orders and stays</h2><details><summary>Is a KOT the same as a bill?</summary><p>No. A KOT tells the kitchen what to prepare. A bill states what the customer owes, and a payment records money received.</p></details><details><summary>Does selecting UPI automatically charge the customer?</summary><p>No. Recording a payment method does not itself initiate a gateway payment. Confirm the actual receipt of money before marking payment.</p></details><details><summary>Why is hotel checkout blocked?</summary><p>Review the guest folio and checkout balance. Outstanding charges need to be settled through the appropriate billing workflow before checkout.</p></details><details><summary>Why can I not check in a guest to an empty room?</summary><p>An empty room may still be dirty or blocked for maintenance. Check both the reservation and the room's readiness.</p></details><details><summary>Can guests scan a table or room QR code to order?</summary><p>Customer scan-and-order is not included in the current documented product. Do not advertise it as an available feature.</p></details>
      <h2 id="connection-questions">Connections and records</h2><details><summary>Can I run the hotel PMS offline?</summary><p>Do not rely on offline hotel operation. The documented offline flow covers supported restaurant POS and kitchen work on a prepared local setup.</p></details><details><summary>A save timed out. Should I immediately do it again?</summary><p>First reopen the order, reservation or guest account and inspect what was saved. A network failure does not prove the transaction was not recorded.</p></details><details><summary>Are reports a replacement for checking actual collections?</summary><p>No. Reconcile recorded payments against cash, card and UPI collections. Room transfers and credit sales explain why sales and immediate collections may differ.</p></details>`,
  },
  {
    id: 'scope',
    group: 'Reference',
    title: 'Product scope & limitations',
    label: 'Scope & limitations',
    description: 'Know what this documentation covers and what you should not assume is available.',
    body: `<h2 id="included">What this guide covers</h2><p>This handbook covers the implemented restaurant POS, menu, tables, kitchen tickets, stock and purchases, staff, reporting, Windows hub and inbuilt hotel workflows described in the product source. A deployed installation may be running an earlier version or have different configuration.</p>
      <h2 id="not-included">What is not included</h2><ul><li><strong>Customer QR scan-and-order:</strong> the proposed table/room ordering feature is on hold.</li><li><strong>OTA or channel-manager synchronisation:</strong> do not assume reservations sync with Booking.com, MakeMyTrip or other travel platforms.</li><li><strong>Automatic payment collection:</strong> recording cash, card or UPI does not itself provide a payment gateway.</li><li><strong>Complete offline hotel operation:</strong> the documented local continuity workflow is for supported restaurant POS and kitchen actions.</li><li><strong>Automatic accounting or tax filing:</strong> recorded tax calculations and exports still require the business's review.</li></ul>
      <h2 id="operational-limits">Operational limits</h2><p>Online functions depend on the deployed backend, database, email provider and network. Offline restaurant use depends on prior authorisation and correct hub/device setup. A disconnected device cannot immediately learn about remote access changes.</p><p>Shared access, room readiness, tax configuration and actual payment receipt still require responsible business processes. Do not assume that the presence of a screen guarantees every operational or regulatory requirement for a hotel or restaurant.</p>
      <h2 id="documentation">Using the documentation</h2><p>This is a public product guide, not a live demo. It does not connect to your business database, display guest information or perform transactions. It does not publish pricing, availability guarantees or security certifications.</p><p>If an action is unavailable in your installation, check the version and permissions with your owner or administrator. For routine questions, start with <a href="#/faq">common questions</a>.</p>`,
  },
];
