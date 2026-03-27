import 'dart:html';

class Task {
  int id;
  String description;
  bool completed;

  Task(this.id, this.description, {this.completed = false});
}

class TodoApp {
  List<Task> tasks = [];
  int nextId = 1;

  late FormElement form;
  late InputElement input;
  late UListElement list;
  late Element counter;

  TodoApp() {
    form = querySelector('#todo-form') as FormElement;
    input = querySelector('#task-input') as InputElement;
    list = querySelector('#task-list') as UListElement;
    counter = querySelector('#pending-counter')!;

    form.onSubmit.listen(addTask);
  }

  void addTask(Event e) {
    e.preventDefault();
    String description = input.value?.trim() ?? '';
    if (description.isEmpty) return;

    final newTask = Task(nextId++, description);
    tasks.add(newTask);
    input.value = '';
    render();
  }

  void toggleTask(int id) {
    var task = tasks.firstWhere((t) => t.id == id);
    task.completed = !task.completed;
    render();
  }

  void removeTask(int id) {
    tasks.removeWhere((t) => t.id == id);
    render();
  }

  void render() {
    list.children.clear();
    int pendingCount = 0;

    for (var task in tasks) {
      if (!task.completed) pendingCount++;

      LIElement li = LIElement();
      if (task.completed) li.classes.add('completed');

      SpanElement span = SpanElement()
        ..classes.add('task-text')
        ..text = task.description
        ..onClick.listen((_) => toggleTask(task.id));

      ButtonElement deleteBtn = ButtonElement()
        ..classes.add('delete-btn')
        ..text = 'Remover'
        ..onClick.listen((e) {
          e.stopPropagation();
          removeTask(task.id);
        });

      li.children.addAll([span, deleteBtn]);
      list.children.add(li);
    }

    counter.text = pendingCount.toString();
  }
}

void main() {
  TodoApp();
}
