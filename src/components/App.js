import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

export default function App() {
    const [items, setItems] = useState([]);

    function handelDeleteItem(id) {
        setItems((items) => items.filter((items) => items.id !== id));
    }

    function handleToggleItem(id) {
        setItems((items) =>
            items.map((items) =>
                items.id === id ? { ...items, packed: !items.packed } : items
            )
        );
    }

    return (
        <div className="app">
            <Logo />
            <Form setItems={setItems} />
            <PackingList
                items={items}
                onDeleteItem={handelDeleteItem}
                onToggleItem={handleToggleItem}
                setItems={setItems}
            />
            <Stats items={items} />
        </div>
    );
}
