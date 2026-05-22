<script lang="ts">
    import Display from './lib/components/display.svelte';
    import Teclado from './lib/components/teclado.svelte';
    import CalculadoraModel from './lib/models/CalculadoraModel';

    let calc = new CalculadoraModel();

    function numero(event: CustomEvent<string>) {
        calc = calc.numeroDigitado(event.detail);
    }

    function operador(event: CustomEvent<string>) {
        calc = calc.operadorDigitado(event.detail);
    }

    function limpar() {
        calc = calc.limpar();
    }

    function calcular() {
        calc = calc.calcular('');
    }
</script>

<main>
    <Display value={calc.valor ?? ''} />

    <Teclado
        on:numero={numero}
        on:operador={operador}
        on:limpar={limpar}
        on:calcular={calcular}
    />
</main>

<style>
main {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 440px;
    width: 200px;
}
</style>