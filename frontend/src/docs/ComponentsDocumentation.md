# Posteamelo UI Components Library

This document provides comprehensive documentation for all reusable UI components available in the Posteamelo platform.

## Table of Contents

1. [Basic Components](#basic-components)
   - [Alert](#alert)
   - [Avatar](#avatar)
   - [Badge](#badge)
   - [Button](#button)
   - [Card](#card)
   - [Chip](#chip)
   - [Skeleton](#skeleton)
   - [Tag](#tag)
   - [Tooltip](#tooltip)

2. [Form Components](#form-components)
   - [FileUpload](#fileupload)
   - [Input](#input)
   - [Rating](#rating)
   - [Switch](#switch)

3. [Navigation Components](#navigation-components)
   - [Breadcrumb](#breadcrumb)
   - [Dropdown](#dropdown)
   - [Pagination](#pagination)
   - [Tabs](#tabs)

4. [Feedback Components](#feedback-components)
   - [Modal](#modal)
   - [Progress](#progress)
   - [Toast](#toast)

5. [Data Display Components](#data-display-components)
   - [Accordion](#accordion)
   - [Carousel](#carousel)
   - [Comment](#comment)
   - [Table](#table)
   - [Timeline](#timeline)

---

## Basic Components

### Alert

Displays important messages to users.

```jsx
<Alert 
  type="success" 
  message="Operation completed successfully!" 
  dismissible={true} 
  autoClose={5000}
  onClose={() => console.log('Alert closed')}
/>
```

**Props:**
- `type` (string): 'success', 'error', 'warning', 'info' (default: 'info')
- `message` (string): Alert message content
- `dismissible` (boolean): Whether alert can be dismissed (default: true)
- `autoClose` (number): Time in ms to auto-close (0 to disable) (default: 0)
- `onClose` (function): Called when alert is closed

### Button

Interactive button with multiple variants and states.

```jsx
<Button 
  variant="primary" 
  size="medium" 
  fullWidth={false} 
  disabled={false} 
  onClick={() => console.log('Button clicked')}
  type="button"
>
  Click Me
</Button>
```

**Props:**
- `variant` (string): 'primary', 'secondary', 'outline', 'text', 'danger' (default: 'primary')
- `size` (string): 'small', 'medium', 'large' (default: 'medium')
- `fullWidth` (boolean): Whether button takes full width (default: false)
- `disabled` (boolean): Whether button is disabled (default: false)
- `onClick` (function): Click handler
- `type` (string): Button type attribute (default: 'button')
- `children` (node): Button content

### Chip

Compact elements representing attributes, options, or filters.

```jsx
<Chip 
  label="React" 
  variant="filled" 
  color="primary" 
  size="medium" 
  icon="🔍" 
  avatar="https://example.com/avatar.jpg" 
  onClick={() => console.log('Chip clicked')} 
  onDelete={() => console.log('Chip deleted')} 
  disabled={false} 
/>
```

**Props:**
- `label` (string): Text to display
- `variant` (string): 'filled', 'outlined', 'soft' (default: 'filled')
- `color` (string): 'default', 'primary', 'secondary', 'success', 'warning', 'danger' (default: 'default')
- `size` (string): 'small', 'medium', 'large' (default: 'medium')
- `icon` (node): Icon to display before label
- `avatar` (string): URL for avatar image
- `onClick` (function): Click handler
- `onDelete` (function): Delete handler (if provided, shows delete button)
- `disabled` (boolean): Whether chip is disabled (default: false)

### Tag

Labeling and categorization component.

```jsx
<Tag 
  text="Featured" 
  color="blue" 
  size="md" 
  clickable={true} 
  to="/featured" 
  onClick={() => console.log('Tag clicked')} 
  removable={true} 
  onRemove={() => console.log('Tag removed')} 
/>
```

**Props:**
- `text` (string): Tag text content
- `color` (string): Custom color
- `size` (string): 'sm', 'md', 'lg' (default: 'md')
- `clickable` (boolean): Whether tag is clickable (default: false)
- `to` (string): Link destination if clickable
- `onClick` (function): Click handler
- `removable` (boolean): Whether tag has remove button (default: false)
- `onRemove` (function): Remove handler

---

## Form Components

### FileUpload

Drag-and-drop file uploading with preview and validation.

```jsx
<FileUpload 
  onFileSelect={(files) => console.log('Files selected:', files)} 
  onFileRemove={(index, files) => console.log('File removed:', index)} 
  accept="image/*,.pdf" 
  multiple={true} 
  maxSize={5 * 1024 * 1024} 
  maxFiles={5} 
/>
```

**Props:**
- `onFileSelect` (function): Called when files are selected
- `onFileRemove` (function): Called when a file is removed
- `accept` (string): MIME types to accept (default: '*/*')
- `multiple` (boolean): Allow multiple file selection (default: false)
- `maxSize` (number): Maximum file size in bytes (default: 5MB)
- `maxFiles` (number): Maximum number of files allowed (default: 5)

### Rating

Star rating input for collecting user feedback.

```jsx
<Rating 
  value={3.5} 
  onChange={(newValue) => console.log('New rating:', newValue)} 
  max={5} 
  precision={0.5} 
  size="medium" 
  readOnly={false} 
  showValue={true} 
/>
```

**Props:**
- `value` (number): Current rating value
- `onChange` (function): Called when rating changes
- `max` (number): Maximum rating value (default: 5)
- `precision` (number): Rating precision (0.5 or 1) (default: 1)
- `size` (string): 'small', 'medium', 'large' (default: 'medium')
- `readOnly` (boolean): Whether rating is read-only (default: false)
- `showValue` (boolean): Whether to show numeric value (default: false)

### Switch

Toggle between two states.

```jsx
<Switch 
  checked={true} 
  onChange={(checked) => console.log('Switch toggled:', checked)} 
  label="Enable notifications" 
  size="medium" 
  disabled={false} 
/>
```

**Props:**
- `checked` (boolean): Whether switch is checked
- `onChange` (function): Called when switch is toggled
- `label` (string): Label text
- `size` (string): 'small', 'medium', 'large' (default: 'medium')
- `disabled` (boolean): Whether switch is disabled (default: false)

---

## Navigation Components

### Breadcrumb

Shows the current page's location in a navigational hierarchy.

```jsx
<Breadcrumb 
  items={[
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'Laptops', to: '/products/laptops', active: true }
  ]} 
  separator="/" 
/>
```

**Props:**
- `items` (array): Array of breadcrumb items with label and to (path)
- `separator` (string): Custom separator character (default: '/')

### Pagination

Navigate between pages of content.

```jsx
<Pagination 
  currentPage={3} 
  totalPages={10} 
  onPageChange={(page) => console.log('Page changed:', page)} 
  maxPageButtons={5} 
/>
```

**Props:**
- `currentPage` (number): Current active page
- `totalPages` (number): Total number of pages
- `onPageChange` (function): Called when page changes
- `maxPageButtons` (number): Maximum number of page buttons to show (default: 5)

---

## Feedback Components

### Modal

Dialogs that require user interaction.

```jsx
<Modal 
  isOpen={true} 
  onClose={() => console.log('Modal closed')} 
  title="Confirmation" 
  size="medium" 
  showCloseButton={true}
>
  <p>Are you sure you want to proceed?</p>
  <div className="modal-footer">
    <Button variant="secondary" onClick={() => console.log('Cancel')}>Cancel</Button>
    <Button variant="primary" onClick={() => console.log('Confirm')}>Confirm</Button>
  </div>
</Modal>
```

**Props:**
- `isOpen` (boolean): Whether modal is open
- `onClose` (function): Called when modal is closed
- `title` (string): Modal title
- `children` (node): Modal content
- `size` (string): 'small', 'medium', 'large', 'full' (default: 'medium')
- `showCloseButton` (boolean): Whether to show close button (default: true)

### Progress

Display progress of tasks with bars or steps.

```jsx
// Progress Bar
<Progress.Bar 
  value={65} 
  variant="default" 
  striped={false} 
  animated={false} 
  showLabel={true} 
  size="md" 
/>

// Progress Steps
<Progress.Steps 
  steps={['Cart', 'Shipping', 'Payment', 'Confirmation']} 
  currentStep={2} 
  orientation="horizontal" 
/>
```

**Progress.Bar Props:**
- `value` (number): Current progress value (0-100)
- `variant` (string): 'default', 'success', 'warning', 'danger' (default: 'default')
- `striped` (boolean): Whether to show striped pattern (default: false)
- `animated` (boolean): Whether to animate the stripes (default: false)
- `showLabel` (boolean): Whether to show percentage label (default: false)
- `size` (string): 'sm', 'md', 'lg' (default: 'md')

**Progress.Steps Props:**
- `steps` (array): Array of step labels
- `currentStep` (number): Index of current active step (0-based)
- `orientation` (string): 'horizontal', 'vertical' (default: 'horizontal')

---

## Data Display Components

### Accordion

Vertically stacked sections of content that can be expanded/collapsed.

```jsx
<Accordion>
  <Accordion.Item title="Section 1" isOpen={true}>
    <p>Content for section 1</p>
  </Accordion.Item>
  <Accordion.Item title="Section 2">
    <p>Content for section 2</p>
  </Accordion.Item>
</Accordion>
```

**Accordion Props:**
- `items` (array): Array of accordion items with title and content
- `allowMultiple` (boolean): Whether multiple items can be open at once (default: false)

**Accordion.Item Props:**
- `title` (string): Title of the accordion item
- `children` (node): Content of the accordion item
- `isOpen` (boolean): Whether the accordion is initially open (default: false)
- `onToggle` (function): Called when accordion is toggled

### Table

Responsive tables for displaying structured data.

```jsx
<Table 
  columns={[
    { key: 'name', header: 'Name' },
    { key: 'age', header: 'Age' },
    { key: 'email', header: 'Email' }
  ]} 
  data={[
    { id: 1, name: 'John Doe', age: 28, email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', age: 32, email: 'jane@example.com' }
  ]} 
  sortable={true} 
  selectable={false} 
  onRowClick={(row) => console.log('Row clicked:', row)} 
  emptyMessage="No data available" 
/>
```

**Props:**
- `columns` (array): Array of column objects with key and header
- `data` (array): Array of data objects
- `sortable` (boolean): Whether columns are sortable (default: false)
- `selectable` (boolean): Whether rows are selectable (default: false)
- `onRowClick` (function): Called when a row is clicked
- `emptyMessage` (string): Message to display when data is empty

### Timeline

Display chronological events or activities.

```jsx
<Timeline 
  items={[
    { 
      id: 1, 
      title: 'Project Started', 
      date: '2023-01-15', 
      content: 'Initial project setup', 
      status: 'completed' 
    },
    { 
      id: 2, 
      title: 'Phase 1', 
      date: '2023-02-10', 
      content: 'Development phase 1', 
      status: 'current' 
    }
  ]} 
  orientation="vertical" 
  alternating={false} 
/>
```

**Props:**
- `items` (array): Array of timeline items
- `orientation` (string): 'vertical', 'horizontal' (default: 'vertical')
- `alternating` (boolean): Whether items alternate sides (default: false)

---

## Usage Example

Here's an example of how to use multiple components together:

```jsx
import React, { useState } from 'react';
import { Button, Modal, Toast, Alert } from './components';

function MyComponent() {
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  return (
    <div>
      <Alert 
        type="info" 
        message="This is an example of our component library." 
      />
      
      <Button 
        variant="primary" 
        onClick={() => setShowModal(true)}
      >
        Open Modal
      </Button>
      
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title="Example Modal"
      >
        <p>This is an example of our reusable components.</p>
        <Button onClick={() => {
          setShowModal(false);
          setShowToast(true);
        }}>
          Close and Show Toast
        </Button>
      </Modal>
      
      <Toast 
        show={showToast}
        onClose={() => setShowToast(false)}
        message="Action completed successfully!"
        type="success"
        autoClose={3000}
      />
    </div>
  );
}
```
