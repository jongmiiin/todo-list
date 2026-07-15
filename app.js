// HTML 요소 가져오기
const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");

// 카운터 요소 가져오기
const totalCountEl = document.querySelector("#totalCount");
const doneCountEl = document.querySelector("#doneCount");
const remainCountEl = document.querySelector("#remainCount");

const emptyMessage = document.querySelector("#emptyMessage");

// 폼이 제출될 때 실행된다.
todoForm.addEventListener("submit", function (event) {
    // form 태그는 기본적으로 제출 시 화면을 새로고침한다.
    // TodoList에서는 새로고침이 필요 없으므로 기본 동작을 막는다.
    event.preventDefault();

    // 입력값의 앞뒤 공백을 제거한다.
    const todoText = todoInput.value.trim();

    // 입력값이 비어 있으면 경고창을 보여 주고 함수를 종료한다.
    if (todoText === "") {
        alert("할 일을 입력하세요.");
        todoInput.focus();
        return;
    }

    // 입력한 내용을 목록에 추가한다.
    addTodo(todoText);

    // 할 일을 추가하기 시작하면 새로고침 경고 메시지를 숨김
    sessionStorage.removeItem("wasRefreshed");
    emptyMessage.computedStyleMap.display = "none";
    
    // 입력창을 비운다.
    todoInput.value = "";

    // 다시 입력할 수 있도록 입력창에 커서를 둔다.
    todoInput.focus();
});

// 할 일을 화면에 추가하는 함수
function addTodo(todoText) {
    // 체크박스와 텍스트를 묶어줄 div 상자 생성
    const todoContent = document.createElement("div");
    todoContent.className = "todo-content";

    // li 태그를 만든다.
    const todoItem = document.createElement("li");
    todoItem.className = "todo-item";

    // 체크박스 생성
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox"

    // 할 일 내용이 들어갈 span 태그를 만든다.
    const todoTextSpan = document.createElement("span");
    todoTextSpan.className = "todo-text";

    // textContent를 사용하면 입력한 문자를 그대로 표시한다.
    // 예: <h1>테스트</h1>를 입력해도 HTML 태그로 실행되지 않는다.
    todoTextSpan.textContent = todoText;

    // div 상자 안에 체크박스와 텍스트를 먼저 넣는다
    todoContent.appendChild(checkbox);
    todoContent.appendChild(todoTextSpan);

    // 버튼을 담을 div 태그를 만든다.
    const actionBox = document.createElement("div");
    actionBox.className = "todo-actions";

    // 완료 버튼을 만든다.
    const doneButton = document.createElement("button");
    doneButton.type = "button";
    doneButton.className = "done-button";
    doneButton.textContent = "완료";

    // 삭제 버튼을 만든다.
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "삭제";

    // 체크박스 클릭 시에도 이벤트 발생
    checkbox.addEventListener("change", function (){
        if (checkbox.checked) {
            todoItem.classList.add("done");
        } else {
            todoItem.classList.remove("done");
        }
        updateCounter();
    });

    // 완료 버튼을 클릭하면 done 클래스를 추가하거나 제거한다.
    doneButton.addEventListener("click", function () {
        todoItem.classList.toggle("done");

        // li 상태에 맞춰 실제 체크박스의 체크도 연동
        checkbox.checked = todoItem.classList.contains("done");

        updateCounter();
    });

    // 삭제 버튼을 클릭하면 현재 할 일 항목을 제거한다.
    deleteButton.addEventListener("click", function () {
        todoItem.remove();
        updateCounter();
    });

    // 완료 버튼과 삭제 버튼을 actionBox 안에 넣는다.
    actionBox.appendChild(doneButton);
    actionBox.appendChild(deleteButton);

    // 할 일 내용과 버튼 영역을 li 안에 넣는다.
    todoItem.appendChild(todoContent);
    todoItem.appendChild(actionBox);

    // 완성된 li를 ul 목록에 추가한다.
    todoList.appendChild(todoItem);

    // 추가되었으니 카운터 갱신
    updateCounter();
}

// 카운터를 계산하고 화면에 업데이트하는 함수
function updateCounter() {
    const totalItems = document.querySelectorAll(".todo-item").length;
    const doneItems = document.querySelectorAll(".todo-item.done").length;
    const remainItems = totalItems - doneItems;

    totalCountEl.textContent = totalItems;
    doneCountEl.textContent = doneItems;
    remainCountEl.textContent = remainItems;

    // 사용자가 목록을 지워서 0개가 되었을 때는 안내문이 뜨지 않음
    if (totalItems > 0) {
        emptyMessage.style.display = "none";
    }
}

// 페이지가 새로고침 되었는지 감지하는 부분
// 브라우저가 화면을 그릴 때(performance.navigation) 새로고침 타입인지 체크
if (performance.getEntriesByType("navigation")[0].type === "reload") {
    // 새로고침된 것이 맞다면 세션 저장소에 흔적을 남김
    sessionStorage.setItem("wasRefreshed", "true");
}

// 페이지가 로드되었을 때, 새로고침 흔적이 남아있다면 안내문
if (sessionStorage.getItem("wasRefreshed") === "true") {
    emptyMessage.style.display = "flex";
} else {
    emptyMessage.style.display = "none";
}