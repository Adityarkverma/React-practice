## 🔢 Pagination Component

### 🔹 Problem

Implement a pagination system to display a large list of items in smaller chunks (pages). Users should be able to navigate between pages using controls like **Next**, **Previous**, and page numbers.

---

### 🔹 Features

* Display items page-wise
* Next and Previous navigation
* Direct page number selection
* Disable buttons at boundaries (first/last page)
* Dynamic calculation of total pages

---

### 🔹 Concepts Used

* useState (current page management)
* Array slicing (to display paginated data)
* Event handling
* Conditional rendering

---


Handle navigation:

   * Next → `setCurrentPage(prev => prev + 1)`
   * Prev → `setCurrentPage(prev => prev - 1)`
   * Specific page → `setCurrentPage(pageNumber)`

---

### 🔹 Learnings

* Efficient handling of large datasets in UI
* State-driven rendering in React
* Logic separation between UI and data
* Handling edge cases (first/last page)

---

### 🔹 Edge Cases Handled

* Prevent navigation below page 1
* Prevent navigation beyond total pages
* Handle empty data gracefully

---

### 🔹 How to Run

```bash
npm install
npm run dev
```
