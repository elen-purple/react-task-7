import { Component } from "react";
import "./TaskList.scss";

export class TaskList extends Component {
  state = {
    list: [],
  };

  makeLayout = () => {
    return this.state.list.length ? (
      this.state.list.map((item) => (
        <li className="task__item" id={item.id} key={item.id}>
          <p className="task__text">{item.text}</p>
          <button className="task__btn" data-action="delete" type="button">
            ✖
          </button>
        </li>
      ))
    ) : (
      <p className="task__desc">You haven`t got any tasks...</p>
    );
  };

  addTask = (e) => {
    e.preventDefault();
    const id = this.state.list.length
      ? Number.parseInt(this.state.list[this.state.list.length - 1].id) + 1
      : 1;
    this.state.list.push({
      id: `${id}`,
      text: e.currentTarget.querySelector("#task-input").value,
    });
    e.currentTarget.querySelector("#task-input").value = "";
    document.querySelector("#task-list").innerHTML = this.state.list
      .map(
        (item) =>
          `<li class='task__item' id='${item.id}' key='${item.id}'>
        <p class="task__text">${item.text}</p>
        <button class="task__btn" data-action="delete" type="button">
          ✖
        </button>
      </li>`
      )
      .join("");
  };

  deleteTask = (e) => {
    if (e.target.dataset.action === "delete") {
      this.state.list.splice(
        this.state.list.indexOf(
          this.state.list.find((item) => item.id === e.target.parentElement.id)
        ),
        1
      );
      document.querySelector("#task-list").innerHTML = this.state.list
        .map(
          (item) =>
            `<li class='task__item' id='${item.id}' key='${item.id}'>
        <p class="task__text">${item.text}</p>
        <button class="task__btn" data-action="delete" type="button">
          ✖
        </button>
      </li>`
        )
        .join("");
      if (document.querySelector("#task-list").innerHTML === "") {
        document.querySelector(
          "#task-list"
        ).innerHTML = `<p class="task__desc">You haven't got any tasks...</p>`;
      }
    }
  };

  render() {
    return (
      <section className="task">
        <div className="container">
          <h1 className="task__title">Task List 📝</h1>
          <form className="task__form" onSubmit={this.addTask}>
            <input
              className="task__input"
              required
              type="text"
              placeholder="Enter your task"
              id="task-input"
            />
            <button className="task__submit" type="submit">
              Add task
            </button>
          </form>
          <ul className="task__list" id="task-list" onClick={this.deleteTask}>
            {this.makeLayout()}
          </ul>
        </div>
      </section>
    );
  }
}
