import HomeworkAssignment from "./homework-assignment.js";

export default class ProgrammingAssignment extends HomeworkAssignment {
    #programmingLanguage;

    constructor(title, maxScore, isCompleted, programmingLanguage) {
        super(title, maxScore, isCompleted);
        this.programmingLanguage = programmingLanguage;
    }

    get programmingLanguage() {
        return this.#programmingLanguage;
    }

    set programmingLanguage(value) {
        if (typeof value !== "string" || value.trim() === "") {
            throw new TypeError("Язык программирования должен быть непустой строкой");
        }
        this.#programmingLanguage = value;
    }

    show() {
        console.log({
            title: this.title,
            maxScore: this.maxScore,
            isCompleted: this.isCompleted,
            programmingLanguage: this.programmingLanguage
        });
    }

    delete() {
        this.#programmingLanguage = null;
        super.delete();
    }

    copy() {
        return this;
    }

    static clone(assignment) {
        if (!(assignment instanceof ProgrammingAssignment)) {
            throw new TypeError("Для клонирования передайте экземпляр ProgrammingAssignment");
        }

        return new ProgrammingAssignment(
            assignment.title,
            assignment.maxScore,
            assignment.isCompleted,
            assignment.programmingLanguage
        );
    }
}
