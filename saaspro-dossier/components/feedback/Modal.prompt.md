Dialog; footer takes Buttons (outline cancel + primary confirm).

\`\`\`jsx
<Modal open={open} title="Delete order?" onClose={close} footer={<><Button variant="outline">Cancel</Button><Button variant="danger">Delete</Button></>}>This can't be undone.</Modal>
\`\`\`
