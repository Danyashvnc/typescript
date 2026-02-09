
class Visa {
    private country: string;
    private isValid: boolean;
    private year: number;


    public getCountry(): string {
        return this.country;
    }

    public getIsValid(): boolean {
        return this.isValid;
    }

    public getYear(): number {
        return this.year;
    }

  
    constructor() {
        const countries = ["Арстоцка", "Колечия", "Орбистан"];
        const randomIndex = Math.floor(Math.random() * countries.length);
        
        this.country = countries[randomIndex];
        this.isValid = Math.random() >= 0.5;
        this.year = Math.floor(Math.random() * (2051 - 2000)) + 2000; // от 2000 до 2050
    }

    public showInfo(): void {
        console.log(`Страна: ${this.country}`);
        console.log(`Валидность: ${this.isValid}`);
        console.log(`Год выдачи: ${this.year}`);
    }
}


class BorderGuard {

    public checkVisa(visa: Visa): string {

        const country = visa.getCountry();
        if (country !== "Арстоцка" && country !== "Орбистан") {
            return "Враждебная страна";
        }


        if (!visa.getIsValid()) {
            return "ПОДДЕЛКА!";
        }


        const year = visa.getYear();
        const currentYear = new Date().getFullYear();

        if (year + 5 < currentYear) {
            return "Некорректный год выпуска";
        }


        return "Въезд разрешен";
    }
}


function main(): void {

    const visa1 = new Visa();
    const visa2 = new Visa();
    const visa3 = new Visa();


    const borderGuard = new BorderGuard();


    console.log("=== Виза 1 ===");
    visa1.showInfo();
    console.log(borderGuard.checkVisa(visa1));
    console.log();

    console.log("=== Виза 2 ===");
    visa2.showInfo();
    console.log(borderGuard.checkVisa(visa2));
    console.log();

    console.log("=== Виза 3 ===");
    visa3.showInfo();
    console.log(borderGuard.checkVisa(visa3));
    console.log();
}


main();