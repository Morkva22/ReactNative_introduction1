import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    FlatList,
    StyleSheet,
    Platform,
    Pressable,
} from 'react-native';

type Movie = {
    id: string;
    title: string;
    description: string;
    isSeries: boolean;
};

export default function App(): JSX.Element {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [items, setItems] = useState<Movie[]>([]);

    const addItem = () => {
        if (!title.trim() || !description.trim()) {
            alert('Please fill in both fields');
            return;
        }

        const newItem: Movie = {
            id: Date.now().toString(),
            title: title.trim(),
            description: description.trim(),
            isSeries: title.toLowerCase().includes('series') || title.toLowerCase().includes('serial'),
        };

        setItems(prev => [...prev, newItem]);
        setTitle('');
        setDescription('');
    };

    const renderItem = ({ item }: { item: Movie }) => (
        <View style={styles.card}>
            <Text style={styles.emoji}>{item.isSeries ? 'TV' : 'Movie'}</Text>
            <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>My Movie Collection</Text>
            <Text style={styles.counter}>Total items: {items.length}</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Movie / Series title"
                    value={title}
                    onChangeText={setTitle}
                />
                <TextInput
                    style={[styles.input, styles.descriptionInput]}
                    placeholder="Short description"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                />
                <Pressable style={styles.button} onPress={addItem}>
                    <Text style={styles.buttonText}>Add</Text>
                </Pressable>
            </View>

            <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ListEmptyComponent={<Text style={styles.empty}>List is empty</Text>}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: Platform.OS === 'web' ? 40 : 20,
        paddingTop: Platform.OS === 'web' ? 60 : 50,
    },
    header: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
    counter: { fontSize: 20, textAlign: 'center', color: '#555', marginBottom: 20 },
    inputContainer: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 6,
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 14,
        fontSize: 16,
        marginBottom: 12,
    },
    descriptionInput: { height: 100, textAlignVertical: 'top' },
    button: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 16,
        marginBottom: 12,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    emoji: { fontSize: 40, marginRight: 16 },
    textContainer: { flex: 1 },
    cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    cardDescription: { fontSize: 15, color: '#555', marginTop: 4 },
    empty: { textAlign: 'center', fontSize: 18, color: '#999', marginTop: 50 },
});