<script lang="ts">
    import { createEventDispatcher } from 'svelte';

    const dispatch = createEventDispatcher();

    function clickButton(valor: string) {

        if (valor === 'C') {
            dispatch('limpar');
            return;
        }

        if (valor === '=') {
            dispatch('calcular');
            return;
        }

        if (['+', '-', '*', '/'].includes(valor)) {
            dispatch('operador', valor);
            return;
        }

        dispatch('numero', valor);
    }
</script>

<div class="teclado">

    <div class="linha">
        <button on:click={() => clickButton('1')}>1</button>
        <button on:click={() => clickButton('2')}>2</button>
        <button on:click={() => clickButton('3')}>3</button>
        <button on:click={() => clickButton('+')}>+</button>
    </div>

    <div class="linha">
        <button on:click={() => clickButton('4')}>4</button>
        <button on:click={() => clickButton('5')}>5</button>
        <button on:click={() => clickButton('6')}>6</button>
        <button on:click={() => clickButton('-')}>-</button>
    </div>

    <div class="linha">
        <button on:click={() => clickButton('7')}>7</button>
        <button on:click={() => clickButton('8')}>8</button>
        <button on:click={() => clickButton('9')}>9</button>
        <button on:click={() => clickButton('*')}>*</button>
    </div>

    <div class="linha">
        <button on:click={() => clickButton('=')}>=</button>
        <button on:click={() => clickButton('0')}>0</button>
        <button on:click={() => clickButton('C')}>C</button>
        <button on:click={() => clickButton('/')}>/</button>
    </div>

</div>

<style>
.teclado {
    display: flex;
    flex-direction: column;
    width: 100%;
}

.linha {
    width: 100%;
    display: flex;
    justify-content: space-around;
}

button {
    width: 23%;
    height: 50px;
    font-size: 20px;
    margin-top: 5px;
    border-radius: 10px;
    border: none;
    background-color: green;
}
</style>