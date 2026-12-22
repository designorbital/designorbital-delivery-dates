![DesignOrbital Delivery Dates](.github/assets/banner-1544x500.png)

# DesignOrbital Delivery Dates

Show an estimated delivery date on WooCommerce product pages and product cards, with a block you can place and style anywhere.

**[Download the plugin](https://github.com/designorbital/designorbital-delivery-dates/releases/latest/download/designorbital-delivery-dates.zip)**, then upload the zip under **Plugins → Add New Plugin → Upload Plugin**. Please use this link and not "Code → Download ZIP": only this zip has the right folder name.

DesignOrbital Delivery Dates tells customers when an order placed now will arrive, such as "Get it Dec 24 – 28". Set your shop's calendar once, then add the **Delivery Estimate** block where you want it.

It is a real block: you choose its place in the Site Editor, and it uses your theme's fonts and colors.

* Counts only your working days and your carrier's delivery days.
* A cut-off time: later orders count from the next working day.
* Holidays and vacations, as single days or longer periods.
* A date range, or only the last date.
* Eight date formats, in your site's language, and "today" or "tomorrow" when a single date is that close.
* Four ready-made designs, or start blank and build your own.
* The date stays right on cached pages.
* Scripts and styles load only on pages that use the block. No jQuery.

This plugin does not collect any data, set cookies, or connect to external services.

[See the live demo](https://demo.designorbital.com/woo-plugins/delivery-dates/) or [read the guide](https://designorbital.com/wordpress-doc/how-to-use-designorbital-delivery-dates/).

### Set your calendar once

Go to **WooCommerce → Delivery Dates → Calendar** and set your working days, cut-off time, preparation time, delivery time and holidays. A preview shows what a customer who orders now would see, before you save.

### The blocks

* **Delivery Estimate** – Holds the design. **Choose** a ready-made one (simple line, card, timeline or compact), or **Start blank**. Use **Change design** in the toolbar to switch later.
* **Delivery Date** – One date inside the design: the delivery, shipping or order date, with your own text before it.

### When the estimate is hidden

Products that are out of stock, on backorder, virtual, downloadable or sold on another site show no estimate.

### More from DesignOrbital

[DesignOrbital](https://designorbital.com/) makes block themes, blocks and patterns for WordPress. See our [free block themes](https://designorbital.com/theme-price/free/) and [free blocks](https://wordpress.org/plugins/designorbital-starter-blocks/).

## Installation

1. Install and activate WooCommerce, then this plugin.
2. Set your calendar under **WooCommerce → Delivery Dates → Calendar**.
3. In the Site Editor, open the **Single Product** template, add the **Delivery Estimate** block and choose a design.

## Frequently Asked Questions

### How do I show the delivery date on product cards?

In the Site Editor, select the Product Collection block, and add the Delivery Estimate block inside its product template, for example below the price. The compact design is made for this.

### How is the date worked out?

An order counts from today if you work today and the cut-off time has not passed, otherwise from your next working day. Your preparation days are then counted in working days, and the delivery time in the days your carrier delivers. Holidays are skipped.

### Which time zone does the cut-off time use?

The one set under **Settings → General**.

### Does it work with page caching?

Yes. The visitor's browser works the date out again, even when the page comes from a cache.

### Can I use it outside a product?

Yes. On other pages, such as your shipping information, the block shows your shop's general estimate.

### Does it work with classic themes?

You can use the block wherever the block editor is available, such as pages. Product templates with blocks need a block theme.

## Screenshots

**The delivery date on a product page, with the timeline design.**

![The delivery date on a product page, with the timeline design.](.github/assets/screenshot-1.png)

**The delivery date on product cards.**

![The delivery date on product cards.](.github/assets/screenshot-2.png)

**The four ready-made designs.**

![The four ready-made designs.](.github/assets/screenshot-3.png)

**The calendar: working days, cut-off time and delivery time, with a preview of what customers see.**

![The calendar: working days, cut-off time and delivery time, with a preview of what customers see.](.github/assets/screenshot-4.png)

## Source code

The readable source of the scripts and styles is in the plugin's `src` folder. To build it, run `npm install` and `npm run build`.

## Changelog

### 1.0.0
* First release.

## License

GPL-2.0-or-later
