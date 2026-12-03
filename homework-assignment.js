export default class HomeworkAssignment {
    #title;
    #maxScore;
    #isCompleted;
    #isDeleted = false;

    constructor(title, maxScore, isCompleted = false) {
        this.title = title;
        this.maxScore = maxScore;
        this.isCompleted = isCompleted;
    }

    get title() {
        this.#checkDeleted();
        return this.#title;
    }

    set title(value) {
        this.#checkDeleted();
        if (typeof value !== "string" || value.trim() === "") {
            throw new TypeError("Название задания должно быть непустой строкой");
        }
        this.#title = value;
    }

    get maxScore() {
        this.#checkDeleted();
        return this.#maxScore;
    }

    set maxScore(value) {
        this.#checkDeleted();
        if (typeof value !== "number" || value < 0) {
            throw new TypeError("Максимальный балл должен быть неотрицательным числом");
        }
        this.#maxScore = value;
    }

    get isCompleted() {
        this.#checkDeleted();
        return this.#isCompleted;
    }

    set isCompleted(value) {
        this.#checkDeleted();
        if (typeof value !== "boolean") {
            throw new TypeError("Статус выполнения должен быть boolean");
        }
        this.#isCompleted = value;
    }

    #checkDeleted() {
        if (this.#isDeleted) {
            throw new Error("Экземпляр задания удален");
        }
    }

    #completeAssignment() {
        this.#checkDeleted();
        this.#isCompleted = true;
    }

    show() {
        this.#checkDeleted();
        console.log({
            title: this.#title,
            maxScore: this.#maxScore,
            isCompleted: this.#isCompleted
        });
    }

    delete() {
        this.#checkDeleted();
        this.#title = null;
        this.#maxScore = null;
        this.#isCompleted = null;
        this.#isDeleted = true;
        console.log("Задание удалено");
    }

    copy() {
        this.#checkDeleted();
        return this;
    }

    static clone(assignment) {
        if (!(assignment instanceof HomeworkAssignment)) {
            throw new TypeError("Для клонирования передайте экземпляр HomeworkAssignment");
        }

        return new this(
            assignment.title,
            assignment.maxScore,
            assignment.isCompleted
        );
    }
}
