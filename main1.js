var Visa = /** @class */ (function () {
    function Visa() {
        var countries = ["Арстоцка", "Колечия", "Орбистан"];
        var randomIndex = Math.floor(Math.random() * countries.length);
        this.country = countries[randomIndex];
        this.isValid = Math.random() >= 0.5; // true или false
        this.year = Math.floor(Math.random() * (2051 - 2000)) + 2000; // от 2000 до 2050
    }
    Visa.prototype.getCountry = function () {
        return this.country;
    };
    Visa.prototype.getIsValid = function () {
        return this.isValid;
    };
    Visa.prototype.getYear = function () {
        return this.year;
    };

    Visa.prototype.showInfo = function () {
        console.log("\u0421\u0442\u0440\u0430\u043D\u0430: ".concat(this.country));
        console.log("\u0412\u0430\u043B\u0438\u0434\u043D\u043E\u0441\u0442\u044C: ".concat(this.isValid));
        console.log("\u0413\u043E\u0434 \u0432\u044B\u0434\u0430\u0447\u0438: ".concat(this.year));
    };
    return Visa;
}());
var BorderGuard = /** @class */ (function () {
    function BorderGuard() {
    }
    BorderGuard.prototype.checkVisa = function (visa) {
        var country = visa.getCountry();
        if (country !== "Арстоцка" && country !== "Орбистан") {
            return "Враждебная страна";
        }
        if (!visa.getIsValid()) {
            return "ПОДДЕЛКА!";
        }
        var year = visa.getYear();
        var currentYear = new Date().getFullYear();
        if (year + 5 < currentYear) {
            return "Некорректный год выпуска";
        }
        return "Въезд разрешен";
    };
    return BorderGuard;
}());
function main() {
    var visa1 = new Visa();
    var visa2 = new Visa();
    var visa3 = new Visa();
    var borderGuard = new BorderGuard();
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
