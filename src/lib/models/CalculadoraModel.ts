export default class CalculadoraModel {

    private _valor: string | null
    private _acumulador: number
    private _limparTela: boolean
    private _operador: string

    constructor(valor: string | null = null, acumulador: number = 0, limparTela: boolean = false, operador: string = '') {
        this._valor = valor
        this._acumulador = acumulador
        this._limparTela = limparTela
        this._operador = operador
    }

    get valor() {
        return this._valor
    }

    numeroDigitado(num: string) {

        if (this._limparTela || this._valor === null) {
            this._valor = num
            this._limparTela = false
        } else {
            this._valor += num
        }

        return new CalculadoraModel(
            this._valor,
            this._acumulador,
            this._limparTela,
            this._operador
        )
    }

    limpar() {
        return new CalculadoraModel(null, 0, false, '')
    }

    operadorDigitado(operador: string) {
        return this.calcular(operador)
    }

    calcular(operador: string) {

        const acumulador = !this._operador
            ? parseFloat(this._valor!)
            : eval(
                `${this._acumulador} ${this._operador} ${parseFloat(this._valor!)}`
            )

        const valor = !this._operador
            ? this._valor
            : acumulador.toString()

        return new CalculadoraModel(
            valor,
            acumulador,
            operador ? true : false,
            operador
        )
    }
}