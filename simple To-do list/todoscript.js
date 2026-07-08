const todoList=[
  {Name:'Make Dinner',
  Date:'22-12-2007'} ,
  {Name:'Eat Zuchini',
    Date:'12-8-2007'}
  ];
function addTask(){
  const inputElement = document.querySelector('.js-name-input');
  const Name = inputElement.value;
  const dateInputElement = document.querySelector('.js-dueDate');
  const Date = dateInputElement.value;
  todoList.push({Name,Date});
  inputElement.value = '' ;
  dateInputElement.value = '' ;
  renderList();
}
function renderList(){
  let todoListHTML = '';
  for(let i=0;i<todoList.length;i++){
  const {Name,Date} = todoList[i];
  const html = `
    <div>${Name}</div>
    <div>${Date}</div>
    <button class="delete-button" onclick="
      todoList.splice(${i},1);
      renderList();
    ">DELETE</button>
  `;
  todoListHTML += html;
}
  document.querySelector('.js-todo-list').innerHTML=todoListHTML;
}
