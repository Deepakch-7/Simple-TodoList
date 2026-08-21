import { Component } from "react";
import Todoitem from "../todoItem";
import "./index.css";
const initialTodosList = [
  {
    id: 1,
    title: "Book the ticket for today evening",
  },
  {
    id: 2,
    title: "Rent the movie for tomorrow movie night",
  },
  {
    id: 3,
    title: "Confirm the slot for the yoga session tomorrow morning",
  },
  {
    id: 4,
    title: "Drop the parcel at Bloomingdale",
  },
  {
    id: 5,
    title: "Order fruits on Big Basket",
  },
  {
    id: 6,
    title: "Fix the production issue",
  },
  {
    id: 7,
    title: "Confirm my slot for Saturday Night",
  },
  {
    id: 8,
    title: "Get essentials for Sunday car wash",
  },
];

class SimpleTodo extends Component {
  state = { todolist: initialTodosList };
  onDelete = (id) => {
    const { todolist } = this.state;
    const filterList = todolist.filter((ele) => ele.id !== id);
    this.setState({ todolist: filterList });
  };
  render() {
    const { todolist } = this.state;
    return (
      <div className="todo-container">
        <h1>My Simple Todolist</h1>
        <ul>
          {todolist.length != 0 ? (
            todolist.map((ele) => (
              <Todoitem key={ele.id} todoitem={ele} onDelete={this.onDelete} />
            ))
          ) : (
            <p>no Todo work</p>
          )}
        </ul>
      </div>
    );
  }
}

export default SimpleTodo;
