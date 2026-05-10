const swap = (vetor, pos1, pos2) => {
  let aux = vetor[pos1];
  vetor[pos1] = vetor[pos2];
  vetor[pos2] = aux;
};

const shuffle = (vetor, quantidadeTrocas) => {
  for (let i = 0; i < quantidadeTrocas; i++) {
    let pos1 = Math.floor(Math.random() * vetor.length);
    let pos2 = Math.floor(Math.random() * vetor.length);

    swap(vetor, pos1, pos2);
  }
};

const bubble_sort = (vetor) => {
  for (let i = 0; i < vetor.length - 1; i++) {
    for (let j = 0; j < vetor.length - 1 - i; j++) {
      if (vetor[j] > vetor[j + 1]) {
        swap(vetor, j, j + 1);
      }
    }
  }

  return vetor;
};

const selection_sort = (vetor) => {
  for (let i = 0; i < vetor.length - 1; i++) {
    let menor = i;

    for (let j = i + 1; j < vetor.length; j++) {
      if (vetor[j] < vetor[menor]) {
        menor = j;
      }
    }

    if (menor !== i) {
      swap(vetor, i, menor);
    }
  }

  return vetor;
};

const particionamento = (vetor, inicio, fim, pivot) => {
  while (inicio <= fim) {
    while (vetor[inicio] < pivot) {
      inicio++;
    }

    while (vetor[fim] > pivot) {
      fim--;
    }

    if (inicio <= fim) {
      swap(vetor, inicio, fim);
      inicio++;
      fim--;
    }
  }

  return inicio;
};

const quick_sort = (vetor, inicio, fim) => {
  if (inicio < fim) {
    let pivot = vetor[Math.floor((inicio + fim) / 2)];
    let indice = particionamento(vetor, inicio, fim, pivot);

    quick_sort(vetor, inicio, indice - 1);
    quick_sort(vetor, indice, fim);
  }

  return vetor;
};
